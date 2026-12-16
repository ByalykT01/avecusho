import pg from "pg";
import { readFile } from "node:fs/promises";

const connectionString = process.env.POSTGRES_URL;
if (
  !connectionString ||
  !["127.0.0.1", "localhost", "[::1]"].includes(
    new URL(connectionString).hostname,
  )
) {
  throw new Error("Use a local POSTGRES_URL to seed the catalogue.");
}
const works = JSON.parse(
  await readFile(new URL("../src/lib/works.json", import.meta.url), "utf8"),
);
const client = new pg.Client({ connectionString });
await client.connect();
try {
  await client.query("BEGIN");
  await client.query("LOCK TABLE aurora_item IN EXCLUSIVE MODE");
  if ((await client.query("SELECT 1 FROM aurora_item LIMIT 1")).rowCount) {
    console.log("The catalogue already has items. Skipping seed.");
  } else {
    for (const work of works) {
      await client.query(
        "INSERT INTO aurora_item(id,name,url,price,description) VALUES ($1,$2,$3,$4,'')",
        [work.id, work.title, `/gallery/${work.id}.jpg`, work.price],
      );
    }
    await client.query(
      "SELECT setval(pg_get_serial_sequence('aurora_item','id'),max(id)) FROM aurora_item",
    );
    console.log(`Added ${works.length} artworks.`);
  }
  await client.query("COMMIT");
} finally {
  await client.end();
}
