import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shopify Abandoned Cart Analyzer",
  description: "Analyze why customers abandon Shopify carts. Track friction points, recover revenue, and grow your store with actionable insights."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="36759cf4-9add-4833-8d34-4a6b92a4ad21"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  );
}
