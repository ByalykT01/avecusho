"use client";

import type { Item, UserDataProps } from "~/lib/definitions";
import Image from "next/image";
import { artworkTitle, price } from "~/lib/catalogue";
import Link from "next/link";
import { useCurrentUser } from "hooks/use-current-user";
import { useEffect, useState } from "react";
import { LogoutButton } from "../auth/logout-button";
import Spinner from "../spinner";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default function UserData() {
  const user = useCurrentUser() as UserDataProps;
  const [boughtItems, setBoughtItems] = useState<Item[]>([]);
  const [loadingItems, setLoadingItems] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) {
      redirect("/auth/login");
    }
  }, [user]);

  useEffect(() => {
    const fetchBoughtItems = async () => {
      if (user) {
        try {
          const res = await fetch(`/api/bought-items`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ userId: user.id }),
          });

          if (!res.ok) {
            throw new Error(`Error fetching bought items: ${res.statusText}`);
          }

          const data = (await res.json()) as Item[];
          setBoughtItems(data);
        } catch (error) {
          setError(
            error instanceof Error
              ? error.message
              : "An unknown error occurred",
          );
        } finally {
          setLoadingItems(false);
        }
      }
    };

    void fetchBoughtItems();
  }, [user]);

  if (!user) {
    return (
      <div className="flex h-64 items-center justify-center" aria-live="polite">
        <div className="text-center">
          <Spinner />
          <p className="mt-4 text-gray-500">Loading your data...</p>
        </div>
      </div>
    );
  }

  const totalSpent = boughtItems.reduce((sum, item) => {
    const price = parseFloat(item.price.replace(/[^\d.-]/g, ""));
    return sum + (isNaN(price) ? 0 : price);
  }, 0);

  return (
    <>
      <div className="flex flex-wrap items-center gap-6 border-y py-8">
        {user.image && (
          <Image
            src={user.image}
            width={90}
            height={90}
            alt=""
            className="h-20 w-20 rounded-full object-cover"
          />
        )}
        <div className="min-w-0 flex-1 break-words">
          <h2 className="text-xl">{user.name}</h2>
          <p>{user.email}</p>
        </div>
        <div className="flex gap-6">
          <Link href="/profile/edit" className="line">
            Edit profile
          </Link>
          <LogoutButton>
            <button className="line">Log out</button>
          </LogoutButton>
        </div>
      </div>
      <h2 className="work-title my-8">Purchase history</h2>
      {loadingItems ? (
        <p role="status">Loading purchases…</p>
      ) : error ? (
        <p role="alert">
          Couldn’t load your purchase history.{" "}
          <button type="button" className="line" onClick={() => window.location.reload()}>
            Try again
          </button>
        </p>
      ) : !boughtItems.length ? (
        <Link className="line" href="/store">
          Browse artworks
        </Link>
      ) : (
        <>
          <p className="mb-6">
            {boughtItems.length} purchased · {totalSpent.toFixed(2)} zł total
          </p>
          {boughtItems
            .slice()
            .sort(
              (a, b) =>
                Number(new Date(b.updatedAt ?? 0)) -
                Number(new Date(a.updatedAt ?? 0)),
            )
            .map((item) => (
              <Link
                className="flex items-center gap-4 border-t py-4 hover:underline"
                key={item.id}
                href={`/items/${item.id}`}
              >
                <Image
                  width={72}
                  height={90}
                  className="h-24 w-16 object-contain"
                  src={item.url}
                  alt=""
                />
                <div className="flex-1">
                  {artworkTitle(item)}
                  {item.updatedAt && (
                    <p className="text-sm">
                      {new Date(item.updatedAt).toLocaleDateString()}
                    </p>
                  )}
                </div>
                {price(item)}
              </Link>
            ))}
        </>
      )}
    </>
  );
}
