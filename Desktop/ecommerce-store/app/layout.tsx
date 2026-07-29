import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop. — Premium Goods",
  description: "Curated essentials for work, travel, and daily life.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        style={{
          backgroundColor: "#18181b",
          color: "#ffffff",
          fontFamily: "system-ui, sans-serif",
          margin: 0,
          padding: 0,
        }}
      >
        {children}
      </body>
    </html>
  );
}
