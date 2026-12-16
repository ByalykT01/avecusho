import "~/styles/globals.css";
import "@uploadthing/react/styles.css";

import { type Metadata } from "next";
import { CSPostHogProvider } from "./_analytics/provider";
import { SessionProvider } from "next-auth/react";
import { auth } from "auth";
import { Toaster } from "~/components/ui/sonner";
import TopNav from "~/components/nav/topnav";
import Footer from "~/components/nav/footer";

export const metadata: Metadata = {
  title: "Avecusho",
  description:
    "Artwork by Aurora Khokhliuk, a Ukrainian artist based in Poland.",
  icons: [{ rel: "icon", url: "/avecusho.svg" }],
};

export default async function RootLayout({
  children,
  modal,
}: Readonly<{ children: React.ReactNode; modal: React.ReactNode }>) {
  const session = await auth();
  return (
    <CSPostHogProvider>
      <html lang="en">
        <body className="flex min-h-screen flex-col">
          <SessionProvider key={session?.user?.id ?? "guest"} session={session}>
            <TopNav />
            <main className="flex flex-1">
              <Toaster />
              {children}
              {modal}
            </main>
            <Footer />
          </SessionProvider>
        </body>
      </html>
    </CSPostHogProvider>
  );
}
