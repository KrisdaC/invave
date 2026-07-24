"use client";

import type { AboutContent } from "@/generated/prisma/client";
import Image from "next/image";
import { FormEvent, useState } from "react";
import ImageUploadButton from "@/components/admin/ImageUploadButton";

type FormState = {
  heroImage: string;
  sectionImage: string;
  text: string;
};

function Field({
  label,
  value,
  onChange,
  textarea = false,
  preview = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  textarea?: boolean;
  preview?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs text-white/60">{label}</span>
      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={6}
          className="w-full border border-white/20 bg-transparent px-3 py-2 text-sm text-white outline-none focus:border-white/50"
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full border border-white/20 bg-transparent px-3 py-2 text-sm text-white outline-none focus:border-white/50"
        />
      )}
      {preview && <ImageUploadButton onUploaded={onChange} />}
      {preview && value && (
        <div className="relative mt-3 aspect-video w-full max-w-xs overflow-hidden bg-white/5">
          <Image src={value} alt="Preview" fill className="object-cover" />
        </div>
      )}
    </label>
  );
}

export default function AboutSettingsForm({
  about,
}: {
  about: AboutContent;
}) {
  const [form, setForm] = useState<FormState>({
    heroImage: about.heroImage,
    sectionImage: about.sectionImage,
    text: about.text,
  });
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">(
    "idle"
  );

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("saving");

    const res = await fetch("/api/admin/about", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    setStatus(res.ok ? "saved" : "error");
  }

  return (
    <section className="border border-white/10 p-6">
      <h2 className="mb-6 text-xs font-bold tracking-[0.25em] text-white">
        ABOUT US PAGE
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Field
          label="Hero image path"
          value={form.heroImage}
          onChange={(v) => set("heroImage", v)}
          preview
        />
        <Field
          label="Section image path"
          value={form.sectionImage}
          onChange={(v) => set("sectionImage", v)}
          preview
        />
        <Field
          label="About text"
          value={form.text}
          onChange={(v) => set("text", v)}
          textarea
        />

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
