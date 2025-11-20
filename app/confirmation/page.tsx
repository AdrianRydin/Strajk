"use client";

import svgPaths from "../svg/svg-cuu";
import { Bebas_Neue } from "next/font/google";
import Image from "next/image";
import { useNav } from "../components/NavContext";
import { useBooking } from "../context/BookingContext";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: ["400"],
});

function SectionHeader({ title }: { title: string }) {
  return (
    <section className="flex w-full items-center gap-2">
      <div className="h-px flex-1 rounded-sm bg-[#441d81]" />
      <p
        className={`${bebasNeue.className} text-[24px] tracking-[0.72px] text-[#441d81]`}
      >
        {title}
      </p>
      <div className="h-px flex-1 rounded-sm bg-[#441d81]" />
    </section>
  );
}

function InfoField({ label, value }: { label: string; value: string }) {
  return (
    <section className="relative inline-flex w-full">
      <aside className="w-full rounded-md border border-[#441d81] px-3 py-3">
        <p
          className="text-[24px] tracking-[0.72px]"
          style={{ fontFamily: "Work Sans, system-ui, sans-serif" }}
        >
          {value}
        </p>
      </aside>

      <span
        className="absolute -top-2 left-3 bg-[#fff4f1] px-1 text-[10px] uppercase tracking-[0.18em]"
        style={{
          color: "#441d81",
          fontFamily: "Work Sans, system-ui, sans-serif",
        }}
      >
        {label}
      </span>
    </section>
  );
}

function TotalBox({ total }: { total: string }) {
  return (
    <section className="relative w-full rounded-md border border-[#ec315a] px-3 py-4">
      <aside className="flex items-center justify-between">
        <p
          className="text-[24px] font-bold tracking-[0.72px] text-[#ec315a]"
          style={{ fontFamily: "Work Sans, system-ui, sans-serif" }}
        >
          total
        </p>
        <p
          className="text-[24px] font-medium tracking-[0.72px] text-[#ec315a]"
          style={{ fontFamily: "Work Sans, system-ui, sans-serif" }}
        >
          {total}
        </p>
      </aside>
    </section>
  );
}

export default function Confirmation() {
  const { openNav } = useNav();
  const { lastBooking } = useBooking();
  const router = useRouter();

  useEffect(() => {
    console.log("Confirmation lastBooking:", lastBooking);
    if (!lastBooking) {
      router.push("/booking");
    }
  }, [lastBooking, router]);

  if (!lastBooking) return null;

  let whenDisplay = "Unknown";
  if (lastBooking.when) {
    const dateObj = new Date(lastBooking.when);
    if (!Number.isNaN(dateObj.getTime())) {
      const time = dateObj
        .toLocaleTimeString("sv-SE", {
          hour: "2-digit",
          minute: "2-digit",
        })
        .replace(":", ".");

      const date = dateObj
        .toLocaleDateString("sv-SE", {
          day: "numeric",
          month: "short",
        })
        .replace(".", "");

      whenDisplay = `${time}, ${date}`;
    } else {
      whenDisplay = lastBooking.when;
    }
  }

  const whoDisplay =
    typeof lastBooking.people === "number" ? `${lastBooking.people} pers` : "–";

  const lanesDisplay =
    typeof lastBooking.lanes === "number"
      ? `${lastBooking.lanes} lane${lastBooking.lanes > 1 ? "s" : ""}`
      : "–";

  const bookingNumberDisplay = lastBooking.id ?? "–";

  const totalDisplay =
    typeof lastBooking.price === "number" ? `${lastBooking.price} sek` : "–";

  return (
    <section className="relative min-h-screen w-full bg-[#fff4f1]">
      {/* Nav icon */}
      <button
        type="button"
        onClick={openNav}
        className="absolute left-6 top-6 flex h-12 w-12 flex-col items-start gap-2.5 rounded-md bg-[rgba(236,49,90,0.12)] p-2"
      >
        <span className="h-0.5 w-7 rounded-full bg-[#ec315a]" />
        <span className="h-0.5 w-5 rounded-full bg-[#ec315a]" />
        <span className="h-0.5 w-3 rounded-full bg-[#ec315a]" />
      </button>

      {/* Dekor */}
      <div className="pointer-events-none absolute left-1/2 top-20 -z-10 h-[110px] w-[76px] -translate-x-1/2">
        <svg className="block size-full" fill="none" viewBox="0 0 76 110">
          <path d={svgPaths.p12494600} fill="#F2994A" />
        </svg>
      </div>

      <div className="pointer-events-none absolute left-1/2 top-24 -z-10 h-[54px] w-[41px] -translate-x-1/2">
        <svg className="block size-full" fill="none" viewBox="0 0 41 54">
          <path d={svgPaths.p33a28e80} />
        </svg>
      </div>

      {/* Main content */}
      <main className="mx-auto flex min-h-screen max-w-[344px] flex-col items-center gap-8 pt-24 pb-12">
        <section className="flex flex-col items-center gap-2">
          <Image src={"/logo.png"} alt="logo" width={80} height={100} />
          <p
            className={`${bebasNeue.className} text-[40px] tracking-[0.18em] text-[#ec315a]`}
          >
            SEE YOU SOON!
          </p>
        </section>

        <section className="flex w-full flex-col gap-4">
          <SectionHeader title="Booking details" />

          <InfoField label="When" value={whenDisplay} />
          <InfoField label="Who" value={whoDisplay} />
          <InfoField label="Lanes" value={lanesDisplay} />
          <InfoField label="Booking number" value={bookingNumberDisplay} />

          <div className="mt-4">
            <TotalBox total={totalDisplay} />
          </div>

          <button
            type="button"
            className="mt-4 w-full rounded-md bg-[#ec315a] py-4"
          >
            <p
              className="text-center text-[20px] uppercase tracking-[0.72px] text-white font-bold"
              style={{ fontFamily: "Work Sans, system-ui, sans-serif" }}
            >
              Sweet, lets go!
            </p>
          </button>
        </section>
      </main>
    </section>
  );
}
