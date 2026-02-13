import "./globals.css";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Veðurstöðin",
  description:
    "Vefsíða sem sýnir rauntíma veður upplýsingar og birtir samantekt af veðrinu hvar sem er í heiminum",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-[#0f1729] text-gray-100`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
