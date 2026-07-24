"use client";

import { ChangeEvent, useState } from "react";

export default function ImageUploadButton({
  onUploaded,
}: {
  onUploaded: (path: string) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setUploading(true);
    setError(null);

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/admin/upload", {
      method: "POST",
      body: formData,
    });

    if (res.ok) {
      const body = await res.json();
      onUploaded(body.path);
    } else {
      const body = await res.json().catch(() => ({}));
      setError(body.error ?? "Failed to upload image");
    }
    setUploading(false);
  }

  return (
    <div className="mt-2 flex items-center gap-3">
      <label className="cursor-pointer bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20">
        {uploading ? "Uploading…" : "Upload image"}
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          onChange={handleFileChange}
          disabled={uploading}
          className="hidden"
        />
      </label>
      {error && <span className="text-xs text-red-400">{error}</span>}
    </div>
  );
}
