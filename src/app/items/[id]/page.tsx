import FullItemImageView from "~/components/full-item-page";

export default async function ItemPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: itemId } = await params;
  const intItemId = Number(itemId);
  if (Number.isNaN(intItemId)) throw new Error("Invalid item ID");
  return (
    <div className="w-full pt-12">
      <FullItemImageView id={intItemId} />
    </div>
  );
}
