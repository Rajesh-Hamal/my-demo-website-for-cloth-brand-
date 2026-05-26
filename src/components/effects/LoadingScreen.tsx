"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 400);
          return 100;
        }
        return p + Math.random() * 15 + 5;
      });
    }, 120);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#050508]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <p className="font-jp mb-2 text-sm tracking-[0.5em] text-sakura/80">
              桜ストリート
            </p>
            <h1 className="text-4xl font-bold tracking-[0.3em] md:text-6xl">
              <span className="neon-text bg-gradient-to-r from-[#ff4d8d] via-[#ffb7c5] to-[#00f5ff] bg-clip-text text-transparent">
                SAKURA
              </span>
              <br />
              <span className="text-foreground/90">STREET</span>
            </h1>
            <p className="mt-4 text-xs tracking-[0.4em] text-foreground/40 uppercase">
              Luxury Anime Fashion
            </p>
          </motion.div>

          <div className="mt-16 h-[2px] w-64 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full bg-gradient-to-r from-[#ff4d8d] to-[#00f5ff]"
              style={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ ease: "easeOut" }}
            />
          </div>
          <p className="mt-4 font-mono text-xs text-foreground/30">
            {Math.min(Math.round(progress), 100)}%
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
