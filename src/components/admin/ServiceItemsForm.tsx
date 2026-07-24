"use client";

import type { ServiceItem } from "@/generated/prisma/client";
import Image from "next/image";
import { FormEvent, useState } from "react";
import ImageUploadButton from "@/components/admin/ImageUploadButton";

type Row = { id: string; label: string; icon: string };

export default function ServiceItemsForm({ items }: { items: ServiceItem[] }) {
  const [rows, setRows] = useState<Row[]>(
    items.map((item) => ({ id: item.id, label: item.label, icon: item.icon }))
  );
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">(
    "idle"
  );

  function updateRow(id: string, key: keyof Omit<Row, "id">, value: string) {
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [key]: value } : row))
    );
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("saving");

    const res = await fetch("/api/admin/service-items", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: rows }),
    });

    setStatus(res.ok ? "saved" : "error");
  }

  return (
    <section className="border border-white/10 p-6">
      <h2 className="mb-6 text-xs font-bold tracking-[0.25em] text-white">
        OUR SERVICES
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        {rows.map((row, index) => (
          <div key={row.id} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-xs text-white/60">
                Label {index + 1}
              </span>
              <input
                type="text"
                value={row.label}
                onChange={(e) => updateRow(row.id, "label", e.target.value)}
                className="w-full border border-white/20 bg-transparent px-3 py-2 text-sm text-white outline-none focus:border-white/50"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs text-white/60">
                Icon path
              </span>
              <input
                type="text"
                value={row.icon}
                onChange={(e) => updateRow(row.id, "icon", e.target.value)}
                className="w-full border border-white/20 bg-transparent px-3 py-2 text-sm text-white outline-none focus:border-white/50"
              />
              <ImageUploadButton
                onUploaded={(path) => updateRow(row.id, "icon", path)}
              />
              {row.icon && (
                <div className="relative mt-3 h-16 w-16 overflow-hidden bg-white/5">
                  <Image
                    src={row.icon}
                    alt=""
                    fill
                    className="object-contain"
                  />
                </div>
              )}
            </label>
          </div>
        ))}

        <div className="flex items-center gap-4 pt-2">
          <button
            type="submit"
            disabled={status === "saving"}
            className="bg-white px-5 py-2 text-sm font-semibold text-black transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {status === "saving" ? "Saving…" : "Save"}
          </button>
          {status === "saved" && (
            <span className="text-sm text-green-400">Saved</span>
          )}
          {status === "error" && (
            <span className="text-sm text-red-400">Failed to save</span>
          )}
        </div>
      </form>
    </section>
  );
}
