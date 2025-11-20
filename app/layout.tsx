import type { Metadata } from "next";

import "./globals.css";
import { NavProvider } from "./components/NavContext";
import { BookingProvider } from "./context/BookingContext";

export const metadata: Metadata = {
  title: "Strajk",
  description: "Book a bowling session",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <NavProvider>
          <BookingProvider>{children}</BookingProvider>
        </NavProvider>
      </body>
    </html>
  );
}
