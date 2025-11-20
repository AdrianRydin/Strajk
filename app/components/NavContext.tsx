"use client";

import { createContext, useContext, useState } from "react";
import { AnimatePresence } from "framer-motion";
import Nav from "./Nav";

const NavContext = createContext({
  openNav: () => {},
  closeNav: () => {},
});

export function NavProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openNav = () => setIsOpen(true);
  const closeNav = () => setIsOpen(false);

  return (
    <NavContext.Provider value={{ openNav, closeNav }}>
      {children}

      <AnimatePresence>{isOpen && <Nav />}</AnimatePresence>
    </NavContext.Provider>
  );
}

export function useNav() {
  return useContext(NavContext);
}
