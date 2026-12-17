"use client";

import Link from "next/link";
import React, { use, useCallback } from "react";
import { loadStripe, type Stripe } from "@stripe/stripe-js";
import {
  EmbeddedCheckoutProvider,
  EmbeddedCheckout,
} from "@stripe/react-stripe-js";
import type { Stripe as StripeApi } from "stripe";
import { useCurrentUser } from "hooks/use-current-user";
import { usePathname } from "next/navigation";

const stripePromise: Promise<Stripe | null> =
  process.env.CHECKOUT_ENABLED === "true"
    ? loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)
    : Promise.resolve(null);

interface PaymentSecretResponse {
  clientSecret: string;
}

export default function App({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: itemId } = use(params);
  const idAsNumber = Number(itemId);
  const userId = useCurrentUser()?.id;
  const currentPath = usePathname();
  //find the item obj
  const fetchItem = useCallback(async () => {
    try {
      const res = await fetch("/api/item", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemId: idAsNumber }),
      });
      if (!res.ok) {
        throw new Error(`Error: ${res.statusText}`);
      }
      const data = (await res.json()) as StripeApi.Product;

      if (!data.default_price) {
        throw new Error("Default price is missing from the item response");
      }
      return data;
    } catch (error) {
      throw error;
    }
  }, [idAsNumber]);

  const fetchClientSecret = useCallback(async (): Promise<string> => {
    try {
      const item = await fetchItem();
      const res = await fetch("/api/checkout_sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          default_price: item.default_price as string,
          itemId: idAsNumber,
          userId: userId,
          returnPath: currentPath,
        }),
      });

      if (!res.ok) {
        throw new Error(`Error: ${res.statusText}`);
      }

      const data = (await res.json()) as PaymentSecretResponse;

      if (!data.clientSecret) {
        throw new Error("clientSecret not found in response");
      }

      return data.clientSecret;
    } catch (error) {
      throw error;
    }
  }, [fetchItem, idAsNumber, userId, currentPath]);

  if (process.env.CHECKOUT_ENABLED !== "true")
    return (
      <p className="shell py-16">
        Online checkout is unavailable.{" "}
        <Link className="line" href={`/items/${idAsNumber}`}>
          Return to the artwork
        </Link>
      </p>
    );
  const options = { fetchClientSecret };

  return (
    <div id="checkout" className="mt-12 w-full">
      <EmbeddedCheckoutProvider stripe={stripePromise} options={options}>
        <EmbeddedCheckout />
      </EmbeddedCheckoutProvider>
    </div>
  );
}
