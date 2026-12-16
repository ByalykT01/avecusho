import CheckoutResult from "~/components/checkout-result";
export default function ReturnPage({ params }: { params: { id: string } }) {
  return <CheckoutResult itemId={Number(params.id)} />;
}
