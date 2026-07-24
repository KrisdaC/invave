"use client";

import type { HomeContent } from "@/generated/prisma/client";
import Image from "next/image";
import { FormEvent, useState } from "react";
import ImageUploadButton from "@/components/admin/ImageUploadButton";

type FormState = {
  heroImage: string;
  description: string;
  showreelPoster: string;
  showreelVimeoId: string;
  footerAbout: string;
  footerEmail: string;
  socialVimeoUrl: string;
  socialInstagramUrl: string;
  socialFacebookUrl: string;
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
          rows={4}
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

export default function HomeSettingsForm({ home }: { home: HomeContent }) {
  const [form, setForm] = useState<FormState>({
    heroImage: home.heroImage,
    description: home.description,
    showreelPoster: home.showreelPoster,
    showreelVimeoId: home.showreelVimeoId,
    footerAbout: home.footerAbout,
    footerEmail: home.footerEmail,
    socialVimeoUrl: home.socialVimeoUrl,
    socialInstagramUrl: home.socialInstagramUrl,
    socialFacebookUrl: home.socialFacebookUrl,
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

    const res = await fetch("/api/admin/home", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    setStatus(res.ok ? "saved" : "error");
  }

  return (
    <section className="border border-white/10 p-6">
      <h2 className="mb-6 text-xs font-bold tracking-[0.25em] text-white">
        HERO / DESCRIPTION / SHOWREEL / FOOTER
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Field
          label="Hero image path"
          value={form.heroImage}
          onChange={(v) => set("heroImage", v)}
          preview
        />
        <Field
          label="Description text"
          value={form.description}
          onChange={(v) => set("description", v)}
          textarea
        />
        <Field
          label="Showreel poster path"
          value={form.showreelPoster}
          onChange={(v) => set("showreelPoster", v)}
          preview
        />
        <Field
          label="Showreel Vimeo ID"
          value={form.showreelVimeoId}
          onChange={(v) => set("showreelVimeoId", v)}
        />
        <Field
          label="Footer about text"
          value={form.footerAbout}
          onChange={(v) => set("footerAbout", v)}
          textarea
        />
        <Field
          label="Footer contact email"
          value={form.footerEmail}
          onChange={(v) => set("footerEmail", v)}
        />
        <Field
          label="Vimeo URL"
          value={form.socialVimeoUrl}
          onChange={(v) => set("socialVimeoUrl", v)}
        />
        <Field
          label="Instagram URL"
          value={form.socialInstagramUrl}
          onChange={(v) => set("socialInstagramUrl", v)}
        />
        <Field
          label="Facebook URL"
          value={form.socialFacebookUrl}
          onChange={(v) => set("socialFacebookUrl", v)}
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
