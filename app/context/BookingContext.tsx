"use client";

import { createContext, useContext, useState } from "react";
import type { BookingResponse } from "../lib/strajkApi";

interface BookingContextValue {
  lastBooking: BookingResponse | null;
  setLastBooking: (booking: BookingResponse | null) => void;
}

const BookingContext = createContext<BookingContextValue | undefined>(
  undefined
);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [lastBooking, setLastBooking] = useState<BookingResponse | null>(null);

  return (
    <BookingContext.Provider value={{ lastBooking, setLastBooking }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBooking must be used inside BookingProvider");
  }
  return ctx;
}
