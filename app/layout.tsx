import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Food Truck Location Profit Optimizer",
  description: "Find the most profitable locations for your food truck using AI-powered analysis of foot traffic, weather, events, and competition."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c52c0c79-8401-41f9-bf5d-4df56464c3af"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
