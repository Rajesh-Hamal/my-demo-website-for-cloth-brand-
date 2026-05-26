"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Package,
  ShoppingCart,
  MessageSquare,
  Palette,
  Plus,
  Check,
  X,
} from "lucide-react";
import { products } from "@/data/products";

type Tab = "products" | "orders" | "custom" | "tickets" | "delivery";

const mockCustomRequests = [
  { id: "1", user: "yuki@email.com", type: "Custom Pants", theme: "sakura", status: "pending" },
  { id: "2", user: "marcus@email.com", type: "Air Jordan Custom", theme: "naruto", status: "reviewing" },
  { id: "3", user: "amara@email.com", type: "Cargo Pants", theme: "samurai", status: "approved" },
];

const mockOrders = [
  { id: "SSL-ABC123", customer: "yuki@email.com", total: 289, status: "processing" },
  { id: "SSL-DEF456", customer: "marcus@email.com", total: 449, status: "shipped" },
];

export default function AdminPage() {
  const [tab, setTab] = useState<Tab>("products");
  const [customRequests, setCustomRequests] = useState(mockCustomRequests);

  const tabs: { id: Tab; label: string; icon: typeof Package }[] = [
    { id: "products", label: "Products", icon: Package },
    { id: "orders", label: "Orders", icon: ShoppingCart },
    { id: "custom", label: "Custom Requests", icon: Palette },
    { id: "tickets", label: "Support", icon: MessageSquare },
    { id: "delivery", label: "Delivery", icon: Package },
  ];

  const updateRequestStatus = (id: string, status: string) => {
    setCustomRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r))
    );
  };

  return (
    <div className="min-h-screen pt-28 pb-20 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs tracking-widest text-accent uppercase">Admin Panel</p>
            <h1 className="text-4xl font-bold">Dashboard</h1>
          </div>
          <button className="btn-glow flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold">
            <Plus className="h-4 w-4" />
            Add Product
          </button>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { label: "Revenue", value: "$12,450" },
            { label: "Orders", value: "48" },
            { label: "Pending Custom", value: "7" },
            { label: "Open Tickets", value: "3" },
          ].map((stat) => (
            <div key={stat.label} className="glass rounded-xl p-6">
              <p className="text-xs text-foreground/40 uppercase">{stat.label}</p>
              <p className="mt-2 text-2xl font-bold">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex gap-2 overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm whitespace-nowrap ${
                tab === t.id ? "bg-accent" : "glass"
              }`}
            >
              <t.icon className="h-4 w-4" />
              {t.label}
            </button>
          ))}
        </div>

        <motion.div
          key={tab}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-8 glass rounded-2xl overflow-hidden"
        >
          {tab === "products" && (
            <table className="w-full text-sm">
              <thead className="border-b border-white/10 bg-white/5">
                <tr>
                  <th className="p-4 text-left">Product</th>
                  <th className="p-4 text-left">Category</th>
                  <th className="p-4 text-left">Price</th>
                  <th className="p-4 text-left">Stock</th>
                  <th className="p-4 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id} className="border-b border-white/5">
                    <td className="p-4 font-medium">{p.name}</td>
                    <td className="p-4 text-foreground/50">{p.subcategory}</td>
                    <td className="p-4">${p.price}</td>
                    <td className="p-4">{p.stock}</td>
                    <td className="p-4">
                      <button className="text-accent text-xs hover:underline">Edit</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {tab === "orders" && (
            <table className="w-full text-sm">
              <thead className="border-b border-white/10 bg-white/5">
                <tr>
                  <th className="p-4 text-left">Order</th>
                  <th className="p-4 text-left">Customer</th>
                  <th className="p-4 text-left">Total</th>
                  <th className="p-4 text-left">Status</th>
                  <th className="p-4 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {mockOrders.map((o) => (
                  <tr key={o.id} className="border-b border-white/5">
                    <td className="p-4 font-mono">{o.id}</td>
                    <td className="p-4">{o.customer}</td>
                    <td className="p-4">${o.total}</td>
                    <td className="p-4 capitalize">{o.status}</td>
                    <td className="p-4">
                      <select className="rounded glass px-2 py-1 text-xs">
                        <option>processing</option>
                        <option>shipped</option>
                        <option>delivered</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {tab === "custom" && (
            <div className="divide-y divide-white/5">
              {customRequests.map((r) => (
                <div key={r.id} className="flex items-center justify-between p-6">
                  <div>
                    <p className="font-medium">{r.type}</p>
                    <p className="text-sm text-foreground/50">{r.user} · {r.theme}</p>
                    <span className="mt-2 inline-block rounded-full bg-white/10 px-3 py-1 text-xs capitalize">
                      {r.status}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => updateRequestStatus(r.id, "approved")}
                      className="rounded-full bg-green-500/20 p-2 text-green-400"
                    >
                      <Check className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => updateRequestStatus(r.id, "rejected")}
                      className="rounded-full bg-red-500/20 p-2 text-red-400"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "tickets" && (
            <div className="p-8 text-center text-foreground/50">
              Support tickets from /support — reply and resolve here
            </div>
          )}

          {tab === "delivery" && (
            <div className="p-8">
              <p className="text-foreground/50 mb-4">Update delivery status and tracking numbers</p>
              {mockOrders.map((o) => (
                <div key={o.id} className="mb-4 flex gap-4 items-center">
                  <span className="font-mono text-sm">{o.id}</span>
                  <input
                    placeholder="Tracking number"
                    className="flex-1 rounded-lg glass px-4 py-2 text-sm"
                  />
                  <button className="rounded-full bg-accent px-4 py-2 text-xs">Update</button>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
