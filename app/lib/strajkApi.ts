export interface BookingRequest {
  when: string;
  lanes: number;
  people: number;
  shoes: number[];
}

export interface BookingResponse extends BookingRequest {
  price: number;
  id: string;
  active: boolean;
}

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE ??
  "https://731xy9c2ak.execute-api.eu-north-1.amazonaws.com";

const API_KEY = process.env.NEXT_PUBLIC_STRAJK_API_KEY;

interface BookingDetails {
  when: string;
  lanes: number;
  people: number;
  shoes: number[];
  price: number;
  bookingId?: string;
  id?: string;
  active?: boolean;
}

type StrajkApiResponse =
  | {
      success: boolean;
      bookingDetails: BookingDetails;
    }
  | {
      data: {
        success: boolean;
        bookingDetails: BookingDetails;
      };
    };

export async function createBooking(
  payload: BookingRequest
): Promise<BookingResponse> {
  if (!API_KEY) {
    console.error("NEXT_PUBLIC_STRAJK_API_KEY is missing");
    throw new Error("API key is not configured");
  }

  const url = `${API_BASE}/booking`;
  console.log("POST", url, payload);

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": API_KEY,
    },
    body: JSON.stringify(payload),
  });

  const text = await res.text();
  console.log("Booking raw response:", text);

  if (!res.ok) {
    console.error("Booking failed", res.status, text.slice(0, 200));
    throw new Error(
      "Bokningen misslyckades (serverfel). Försök igen om en stund."
    );
  }

  let raw: StrajkApiResponse;
  try {
    raw = JSON.parse(text) as StrajkApiResponse;
  } catch {
    console.error("Failed to parse booking response JSON:", text.slice(0, 200));
    throw new Error("Fick ett oväntat svar från bokningsservern.");
  }

  let bookingLike: BookingDetails | undefined;

  if ("bookingDetails" in raw) {
    bookingLike = raw.bookingDetails;
  } else if ("data" in raw && raw.data && "bookingDetails" in raw.data) {
    bookingLike = raw.data.bookingDetails;
  }

  if (!bookingLike) {
    console.error("bookingDetails saknas i svaret:", raw);
    throw new Error("Fick inget bokningsobjekt från servern.");
  }

  const b = bookingLike;

  const data: BookingResponse = {
    when: b.when,
    lanes: b.lanes,
    people: b.people,
    shoes: b.shoes ?? [],
    price: b.price,
    id: b.bookingId ?? b.id ?? "",
    active: b.active ?? true,
  };

  console.log("Booking mapped response:", data);
  return data;
}
