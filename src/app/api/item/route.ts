import { type NextRequest, NextResponse } from "next/server";
import { getOneItem } from "~/server/queries";
import { artworkTitle } from "~/lib/catalogue";
import Stripe from "stripe";

function getStripe() {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    throw new Error("STRIPE_SECRET_KEY is not configured");
  }
  return new Stripe(secretKey);
}

interface RequestBody {
  itemId: number;
}

export async function POST(req: NextRequest) {
  try {
    const { itemId } = (await req.json()) as RequestBody;

    const foundItem = await getOneItem(itemId);

    if (!foundItem) {
      return NextResponse.json(
        { message: "Item not found in db" },
        { status: 404 },
      );
    }
    const stripe = getStripe();
    if (foundItem.userId)
      return NextResponse.json({ message: "Sold" }, { status: 409 });
    const amount = Math.round(Number(foundItem.price) * 100);
    const products = await stripe.products.list({ active: true, limit: 100 });
    const existingProduct = products.data.find(
      (product) =>
        product.metadata.itemId === String(foundItem.id) &&
        product.metadata.amountPLN === String(amount) &&
        product.name === artworkTitle(foundItem),
    );

    if (existingProduct) {
      // If the product already exists, return it
      return NextResponse.json(existingProduct, { status: 200 });
    }

    // If the product doesn't exist, create a new one

    const newProduct = await stripe.products.create({
      name: artworkTitle(foundItem),
      metadata: { itemId: String(foundItem.id), amountPLN: String(amount) },
      description:
        foundItem.description && foundItem.description !== "No description"
          ? foundItem.description
          : undefined,
      images: foundItem.url.startsWith("https://")
        ? [foundItem.url]
        : undefined,
      default_price_data: {
        currency: "pln",
        unit_amount: amount,
      },
    });

    return NextResponse.json(newProduct, { status: 200 });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Internal Server Error" },
      { status: 500 },
    );
  }
}
