"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";

const links = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["GitHub", "#github"],
  ["Experience", "#experience"],
  ["Contact", "#contact"]
];

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-4 z-40 px-4">
      <nav className="section-shell glass flex h-16 items-center justify-between rounded-full px-5">
        <a href="#home" className="font-semibold tracking-tight text-white">
          Haseeb<span className="text-cyan-300">.</span>AI
        </a>
        <div className="hidden items-center gap-1 md:flex">
          {links.map(([label, href]) => (
            <motion.a
              key={href}
              href={href}
              whileHover={{ y: -2 }}
              className="rounded-full px-4 py-2 text-sm text-white/65 transition hover:bg-white/8 hover:text-white"
            >
              {label}
            </motion.a>
          ))}
        </div>
        <Button asChild size="sm" className="hidden md:inline-flex">
          <a href={profile.resume}>Resume</a>
        </Button>
        <button className="rounded-full p-2 text-white md:hidden" onClick={() => setOpen((value) => !value)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            className="section-shell glass mt-3 rounded-3xl p-4 md:hidden"
          >
            {links.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 text-white/75 hover:bg-white/8">
                {label}
              </a>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
