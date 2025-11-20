"use client";

import Image from "next/image";
import { Bebas_Neue } from "next/font/google";
import { useEffect, useState } from "react";
import Booking from "./pages/Booking";

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: ["400"],
});

function SplashScreen() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#fff4f1]">
      <main
        className={`flex h-64 w-full max-w-3xl flex-col items-center justify-between${bebasNeue.className}`}
      >
        <Image src="/logo.png" alt="Logo" width={100} height={20} priority />
        <div className="flex flex-col items-center justify-center ">
          <h1 className="text-[#EC315A] text-6xl font-bold">STRAJK</h1>
          <h2 className="text-[#340D6D] text-2xl tracking-widest font-extralight">
            BOWLING
          </h2>
        </div>
      </main>
    </div>
  );
}

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden">
      <Booking />

      <div
        className={`absolute inset-0 transition-opacity duration-700 h-full ${
          showSplash
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <SplashScreen />
      </div>
    </div>
  );
}
