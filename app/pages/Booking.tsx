"use client";

import Image from "next/image";
import { Bebas_Neue } from "next/font/google";
import { useState, ReactNode, useRef } from "react";
import { useRouter } from "next/navigation";

import svgPaths from "../svg/svg-dv5";
import { useNav } from "../components/NavContext";
import { createBooking, type BookingRequest } from "../lib/strajkApi";
import { useBooking } from "../context/BookingContext";
import { formatDateDisplayDate } from "../utils/date";
import { formatDisplayTime } from "../utils/time";

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: ["400"],
});

type FloatingLabelFieldProps = {
  label: string;
  borderColor: string;
  labelColor: string;
  children: ReactNode;
  className?: string;
};

type ShoeRowProps = {
  index: number;
  label: string;
  value: number;
  onChange: (index: number, value: number) => void;
  onRemove?: (index: number) => void;
};

type HTMLInputWithPicker = HTMLInputElement & {
  showPicker?: () => void;
};
function FloatingLabelField({
  label,
  borderColor,
  labelColor,
  children,
  className = "",
}: FloatingLabelFieldProps) {
  return (
    <section className={`relative inline-flex ${className}`}>
      <aside
        className="relative w-full rounded-md border px-3 py-3"
        style={{ borderColor }}
      >
        {children}
      </aside>

      <span
        className="absolute -top-2 left-3 bg-[#fff4f1] px-1 text-[10px] uppercase tracking-[0.18em]"
        style={{
          color: labelColor,
          fontFamily: "Work Sans, system-ui, sans-serif",
        }}
      >
        {label}
      </span>
    </section>
  );
}

function SectionHeader({
  title,
  className = "",
}: {
  title: string;
  className?: string;
}) {
  return (
    <section className={`flex w-full items-center gap-2 ${className}`}>
      <div className="h-px flex-1 rounded-sm bg-[#441d81]" />
      <p
        className={`text-[24px] tracking-[0.72px] text-[#441d81] ${bebasNeue.className}`}
      >
        {title}
      </p>
      <div className="h-px flex-1 rounded-sm bg-[#441d81]" />
    </section>
  );
}

function ShoeRow({ index, label, value, onChange, onRemove }: ShoeRowProps) {
  return (
    <section className="inline-flex w-full items-center">
      <FloatingLabelField
        label={label}
        borderColor="#441d81"
        labelColor="#441d81"
        className="w-[243px]"
      >
        <input
          type="number"
          min={20}
          max={60}
          value={Number.isNaN(value) ? "" : value}
          onChange={(e) => onChange(index, Number(e.target.value || 0))}
          className="w-full bg-transparent text-[24px] tracking-[0.72px] outline-none"
          style={{ fontFamily: "Work Sans, system-ui, sans-serif" }}
        />
      </FloatingLabelField>

      <button
        type="button"
        onClick={() => onRemove?.(index)}
        className="relative ml-auto flex size-10 items-center justify-center"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 40 40"
        >
          <circle cx="20" cy="20" r="20" fill="#EC315A" />
        </svg>
        <span className="pointer-events-none absolute text-[28px] font-bold leading-none text-white">
          -
        </span>
      </button>
    </section>
  );
}

export default function Booking() {
  const { openNav } = useNav();
  const router = useRouter();
  const { setLastBooking } = useBooking();

  const [date, setDate] = useState<string>(
    new Date().toISOString().slice(0, 10)
  ); // YYYY-MM-DD
  const [time, setTime] = useState<string>("21:00"); // HH:mm
  const [lanes, setLanes] = useState<number>(1);
  const [people, setPeople] = useState<number>(3);
  const [shoes, setShoes] = useState<number[]>([44, 44, 44]);

  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const dateInputRef = useRef<HTMLInputElement | null>(null);
  const timeInputRef = useRef<HTMLInputElement | null>(null);

  function updateShoe(index: number, value: number) {
    setShoes((prev) => {
      const copy = [...prev];
      copy[index] = value;
      return copy;
    });
  }

  function addShoe() {
    setShoes((prev) => [...prev, 42]);
  }

  function removeShoe(index: number) {
    setShoes((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleSubmit() {
    setError(null);

    if (people <= 0) {
      setError("Du måste ha minst 1 spelare.");
      return;
    }

    if (shoes.length !== people) {
      setError("Antalet skor måste matcha antalet spelare.");
      return;
    }

    if (people > lanes * 4) {
      setError("Max 4 spelare per bana.");
      return;
    }

    const when = `${date}T${time}`;

    const payload: BookingRequest = {
      when,
      lanes,
      people,
      shoes,
    };

    try {
      setIsSubmitting(true);
      const booking = await createBooking(payload);
      setLastBooking(booking);
      router.push("/confirmation");
    } catch (err) {
      console.error(err);
      setError(
        "Det gick inte att genomföra bokningen just nu. Testa igen om en liten stund."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="relative min-h-screen w-full bg-[#fff4f1]">
      {/* Nav-icon */}
      <button
        type="button"
        onClick={openNav}
        className="absolute left-6 top-6 flex h-12 w-12 flex-col items-start gap-2.5 rounded-md bg-[rgba(236,49,90,0.12)] p-2"
      >
        <span className="h-0.5 w-7 rounded-full bg-[#ec315a]" />
        <span className="h-0.5 w-5 rounded-full bg-[#ec315a]" />
        <span className="h-0.5 w-3 rounded-full bg-[#ec315a]" />
      </button>

      {/* Logo + titel */}
      <section className="flex flex-col items-center">
        <section className="mt-12 flex flex-col items-center p-2">
          <Image src={"/logo.png"} alt="logo" width={80} height={100} />
          <p
            className={`${bebasNeue.className} text-[48px] tracking-[0.18em] text-[#ec315a]`}
          >
            BOOKING
          </p>
        </section>
      </section>

      {/* MAIN CONTENT */}
      <section className="mt-6 mx-auto flex w-[344px] flex-col gap-6 pb-12">
        <SectionHeader title="When, what & who" />

        {/* Date + Time */}
        <section className="flex gap-4">
          <FloatingLabelField
            label="Date"
            borderColor="#441d81"
            labelColor="#441d81"
            className="w-40"
          >
            <p
              className="text-[24px] tracking-[0.72px] pointer-events-none"
              style={{ fontFamily: "Work Sans, system-ui, sans-serif" }}
            >
              {formatDateDisplayDate(date)}
            </p>
            <input
              ref={dateInputRef}
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              onClick={(e) => {
                // Öppna alltid pickern direkt när man klickar
                const target = e.currentTarget as HTMLInputWithPicker;
                if (typeof target.showPicker === "function") {
                  target.showPicker();
                }
              }}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            />
          </FloatingLabelField>

          <FloatingLabelField
            label="Time"
            borderColor="#ec315a"
            labelColor="#ec315a"
            className="w-40"
          >
            <p
              className="text-[24px] tracking-[0.72px] pointer-events-none"
              style={{ fontFamily: "Work Sans, system-ui, sans-serif" }}
            >
              {formatDisplayTime(time)}
            </p>
            <input
              ref={timeInputRef}
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              onClick={(e) => {
                const target = e.currentTarget as HTMLInputWithPicker;
                if (typeof target.showPicker === "function") {
                  target.showPicker();
                }
              }}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            />
          </FloatingLabelField>
        </section>

        {/* People */}
        <FloatingLabelField
          label="Number of awesome bowlers"
          borderColor="#441d81"
          labelColor="#441d81"
          className="w-full"
        >
          <input
            type="number"
            min={1}
            value={Number.isNaN(people) ? "" : people}
            onChange={(e) => setPeople(Number(e.target.value || 0))}
            className="w-full bg-transparent text-[24px] tracking-[0.72px] outline-none"
            style={{ fontFamily: "Work Sans, system-ui, sans-serif" }}
          />
        </FloatingLabelField>

        {/* Lanes */}
        <FloatingLabelField
          label="Number of lanes"
          borderColor="#441d81"
          labelColor="#441d81"
          className="w-full"
        >
          <input
            type="number"
            min={1}
            value={Number.isNaN(lanes) ? "" : lanes}
            onChange={(e) => setLanes(Number(e.target.value || 0))}
            className="w-full bg-transparent text-[24px] tracking-[0.72px] outline-none"
            style={{ fontFamily: "Work Sans, system-ui, sans-serif" }}
          />
        </FloatingLabelField>

        <div className="h-3" />

        {/* Shoes */}
        <SectionHeader title="Shoes" />

        <section className="flex flex-col gap-4">
          {shoes.map((value, index) => (
            <ShoeRow
              key={index}
              index={index}
              label={`Shoe size / person ${index + 1}`}
              value={value}
              onChange={updateShoe}
              onRemove={removeShoe}
            />
          ))}
        </section>

        <button
          type="button"
          onClick={addShoe}
          className="mt-2 flex w-full items-center justify-center gap-2"
        >
          <aside className="relative flex size-12 items-center justify-center">
            <svg
              className="block size-full"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 50 50"
            >
              <circle cx="25" cy="25" r="25" fill="#EC315A" />
            </svg>
            <span className="pointer-events-none absolute text-[32px] font-bold leading-none text-white">
              +
            </span>
          </aside>
          <span
            className="text-sm tracking-[0.2em] text-[#ec315a]"
            style={{ fontFamily: "Work Sans, system-ui, sans-serif" }}
          >
            ADD SHOE
          </span>
        </button>

        {/* Errors */}
        {error && (
          <p className="mt-2 text-center text-sm text-red-600">{error}</p>
        )}

        {/* Strike button */}
        <button
          type="button"
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="mt-4 w-full rounded-md bg-[#ec315a] py-4 disabled:opacity-60"
        >
          <p
            className="text-center text-[24px] uppercase tracking-[0.72px] text-white"
            style={{ fontFamily: "Work Sans, system-ui, sans-serif" }}
          >
            {isSubmitting ? "Bokar..." : "strIIIIIike!"}
          </p>
        </button>
      </section>

      {/* Dekor-grafik */}
      <section className="pointer-events-none absolute bottom-10 right-8 h-[110px] w-[76px]">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 76 110"
        >
          <path d={svgPaths.p12494600} fill="#F2C94C" />
        </svg>
      </section>
    </section>
  );
}
