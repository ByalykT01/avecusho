import CheckoutResult from "~/components/checkout-result";

export default async function ReturnPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <CheckoutResult itemId={Number(id)} />;
}
