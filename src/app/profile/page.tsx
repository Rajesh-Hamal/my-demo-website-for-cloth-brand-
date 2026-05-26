"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Package, Heart, Ruler, User } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

function ProfileContent() {
  const params = useSearchParams();
  const tab = params.get("tab") ?? "orders";
  const [user, setUser] = useState<{ email: string; name: string } | null>(null);
  const [measurements, setMeasurements] = useState({
    waist: "",
    inseam: "",
    hip: "",
    foot_length: "",
  });

  useEffect(() => {
    const supabase = createClient();
    if (supabase) {
      supabase.auth.getUser().then(({ data }) => {
        if (data.user) {
          setUser({
            email: data.user.email ?? "",
            name: data.user.user_metadata?.full_name ?? data.user.email?.split("@")[0] ?? "Guest",
          });
        }
      });
    } else {
      const demo = localStorage.getItem("sakura-demo-user");
      if (demo) setUser(JSON.parse(demo));
    }
  }, []);

  const tabs = [
    { id: "orders", label: "Orders", icon: Package },
    { id: "wishlist", label: "Wishlist", icon: Heart },
    { id: "measurements", label: "Measurements", icon: Ruler },
    { id: "account", label: "Account", icon: User },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-4xl font-bold">
          {user ? `Hey, ${user.name}` : "Profile"}
        </h1>
        {user && <p className="mt-2 text-foreground/50">{user.email}</p>}

        {!user && (
          <Link href="/auth/login" className="mt-4 inline-block text-accent hover:underline">
            Sign in to view your profile →
          </Link>
        )}

        <div className="mt-12 flex gap-4 overflow-x-auto scrollbar-hide">
          {tabs.map((t) => (
            <Link
              key={t.id}
              href={`/profile?tab=${t.id}`}
              className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm whitespace-nowrap ${
                tab === t.id ? "bg-accent" : "glass"
              }`}
            >
              <t.icon className="h-4 w-4" />
              {t.label}
            </Link>
          ))}
        </div>

        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-12 glass rounded-2xl p-8"
        >
          {tab === "orders" && (
            <div>
              <h2 className="text-xl font-semibold">Order History</h2>
              <p className="mt-4 text-foreground/50">
                No orders yet.{" "}
                <Link href="/shop" className="text-accent">Start shopping</Link>
              </p>
              <Link href="/tracking" className="mt-4 inline-block text-sm text-accent">
                Track an order →
              </Link>
            </div>
          )}
          {tab === "wishlist" && (
            <div>
              <h2 className="text-xl font-semibold">Wishlist</h2>
              <p className="mt-4 text-foreground/50">Save items from product pages</p>
            </div>
          )}
          {tab === "measurements" && (
            <div>
              <h2 className="text-xl font-semibold">Saved Measurements</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {Object.entries(measurements).map(([key, val]) => (
                  <div key={key}>
                    <label className="text-xs text-foreground/40 capitalize">
                      {key.replace("_", " ")} (in/cm)
                    </label>
                    <input
                      value={val}
                      onChange={(e) =>
                        setMeasurements({ ...measurements, [key]: e.target.value })
                      }
                      className="mt-1 w-full rounded-lg glass px-4 py-2 text-sm outline-none"
                    />
                  </div>
                ))}
              </div>
              <button className="mt-6 rounded-full bg-accent px-6 py-2 text-sm font-bold">
                Save Measurements
              </button>
            </div>
          )}
          {tab === "account" && user && (
            <div>
              <h2 className="text-xl font-semibold">Account Settings</h2>
              <p className="mt-4">Email: {user.email}</p>
              <p className="mt-2 text-sm text-foreground/50">
                Member since {new Date().getFullYear()}
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <Suspense>
      <ProfileContent />
    </Suspense>
  );
}
