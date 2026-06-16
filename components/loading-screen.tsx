"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const id = window.setTimeout(() => setVisible(false), 1100);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center bg-[#050608]"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative flex flex-col items-center gap-5">
            <motion.div
              className="size-20 rounded-full border border-cyan-300/30 bg-cyan-300/5 shadow-[0_0_70px_rgba(88,213,255,0.22)]"
              animate={{ rotate: 360, scale: [1, 1.08, 1] }}
              transition={{ rotate: { duration: 4, repeat: Infinity, ease: "linear" }, scale: { duration: 1.2, repeat: Infinity } }}
            />
            <div className="font-mono text-xs uppercase tracking-[0.34em] text-cyan-100/75">
              Initializing AI Portfolio
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
