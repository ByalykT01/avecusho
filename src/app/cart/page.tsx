import { auth } from "auth";
import { redirect } from "next/navigation";
import CartItems from "~/components/cart/cart-page";

export default async function CartPage() {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) {
    redirect("/auth/login");
  }

  return (
    <section className="shell max-w-5xl py-12">
      <h1 className="title mb-10">Cart</h1>
      <CartItems userId={userId} />
    </section>
  );
}
