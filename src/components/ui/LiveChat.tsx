"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send } from "lucide-react";

export function LiveChat() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-[#ff4d8d] to-[#00f5ff] shadow-lg transition-transform hover:scale-110"
        aria-label="Open chat"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="glass fixed bottom-24 right-6 z-50 flex h-96 w-80 flex-col overflow-hidden rounded-2xl shadow-2xl md:w-96"
          >
            <div className="border-b border-white/10 bg-gradient-to-r from-[#ff4d8d]/20 to-[#00f5ff]/20 p-4">
              <h3 className="font-bold">Sakura Support</h3>
              <p className="text-xs text-foreground/50">Usually replies in minutes</p>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <div className="glass rounded-xl p-3 text-sm">
                <p>Welcome to Sakura Street! 👋</p>
                <p className="mt-2 text-foreground/60">
                  Ask about custom orders, sizing, or delivery. Our team is here to help.
                </p>
              </div>
            </div>
            <form
              className="flex gap-2 border-t border-white/10 p-4"
              onSubmit={(e) => {
                e.preventDefault();
                setMessage("");
              }}
            >
              <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 rounded-full bg-white/5 px-4 py-2 text-sm outline-none focus:ring-1 focus:ring-accent"
              />
              <button
                type="submit"
                className="rounded-full bg-accent p-2 text-white"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
