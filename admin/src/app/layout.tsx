import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Wrap Lab — Admin",
  description: "Admin dashboard for The Wrap Lab",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
