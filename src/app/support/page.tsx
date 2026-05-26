"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useDropzone } from "react-dropzone";

export default function SupportPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    subject: "",
    message: "",
    priority: "normal",
  });
  const [files, setFiles] = useState<string[]>([]);

  const { getRootProps, getInputProps } = useDropzone({
    onDrop: (accepted) => {
      setFiles(accepted.map((f) => f.name));
    },
    maxFiles: 3,
  });

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-5xl font-bold">Support Ticket</h1>
        <p className="mt-4 text-foreground/50">
          Complaints, order issues, or custom design questions
        </p>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-12 glass rounded-2xl p-12 text-center"
          >
            <p className="text-xl font-semibold text-accent">Ticket Submitted</p>
            <p className="mt-4 text-foreground/50">
              Reference: TKT-{Date.now().toString(36).toUpperCase()}
            </p>
            <p className="mt-2 text-sm">Our team will respond within 24 hours</p>
          </motion.div>
        ) : (
          <form
            className="mt-12 space-y-6"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <input
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              placeholder="Subject"
              required
              className="w-full rounded-xl glass px-4 py-3 outline-none focus:ring-1 focus:ring-accent"
            />
            <select
              value={form.priority}
              onChange={(e) => setForm({ ...form, priority: e.target.value })}
              className="w-full rounded-xl glass px-4 py-3 outline-none"
            >
              <option value="low">Low Priority</option>
              <option value="normal">Normal</option>
              <option value="high">High Priority</option>
            </select>
            <textarea
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Describe your issue..."
              rows={6}
              required
              className="w-full rounded-xl glass px-4 py-3 outline-none resize-none focus:ring-1 focus:ring-accent"
            />
            <div
              {...getRootProps()}
              className="cursor-pointer rounded-xl border-2 border-dashed border-white/20 p-8 text-center hover:border-accent/50"
            >
              <input {...getInputProps()} />
              <p className="text-sm text-foreground/50">
                Attach screenshots (optional)
              </p>
              {files.length > 0 && (
                <p className="mt-2 text-xs text-accent">{files.join(", ")}</p>
              )}
            </div>
            <button
              type="submit"
              className="btn-glow w-full rounded-full bg-accent py-4 font-bold tracking-wider uppercase"
            >
              Submit Ticket
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
