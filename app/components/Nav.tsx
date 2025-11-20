"use client";

import { Bebas_Neue } from "next/font/google";
import { useNav } from "./NavContext";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: ["400"],
});

export default function Nav() {
  const { closeNav } = useNav();
  const router = useRouter();

  function goTo(page: string) {
    closeNav();
    router.push(page);
  }

  return (
    <motion.section
      className="fixed inset-0 z-50 bg-[#1C1919] flex flex-col"
      initial={{ y: "-100%", opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: "-100%", opacity: 0 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
    >
      {/* close / nav-icon */}
      <button
        onClick={closeNav}
        className="absolute left-6 top-6 flex flex-col items-start rounded-md bg-[rgba(236,49,90,0.12)] p-2 h-12 w-12 gap-2.5"
      >
        <span className="h-0.5 w-7 rounded-full bg-[#ec315a]" />
        <span className="h-0.5 w-5 rounded-full bg-[#ec315a]" />
        <span className="h-0.5 w-3 rounded-full bg-[#ec315a]" />
      </button>

      {/* länkar */}
      <nav
        className={`${bebasNeue.className} mt-40 flex flex-col items-center gap-12 text-[48px] text-[#ec315a]`}
      >
        <button onClick={() => goTo("/")}>Booking</button>
        <button onClick={() => goTo("/confirmation")}>Confirmation</button>
      </nav>
    </motion.section>
  );
}
