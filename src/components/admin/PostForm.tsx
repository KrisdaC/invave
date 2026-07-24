"use client";

import type { Post } from "@/generated/prisma/client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import ImageUploadButton from "@/components/admin/ImageUploadButton";

function toDateInputValue(date: Date) {
  return new Date(date).toISOString().slice(0, 10);
}

function toVideoLinkValue(post: Post) {
  return post.videoProvider === "youtube"
    ? `https://youtu.be/${post.videoId}`
    : `https://vimeo.com/${post.videoId}`;
}

export default function PostForm({ post }: { post?: Post }) {
  const router = useRouter();
  const isEditing = Boolean(post);

  const [name, setName] = useState(post?.name ?? "");
  const [thumbnail, setThumbnail] = useState(post?.thumbnail ?? "");
  const [description, setDescription] = useState(post?.description ?? "");
  const [videoLink, setVideoLink] = useState(post ? toVideoLinkValue(post) : "");
  const [published, setPublished] = useState(post?.published ?? false);
  const [publishDate, setPublishDate] = useState(
    post ? toDateInputValue(post.publishDate) : toDateInputValue(new Date())
  );
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const res = await fetch(
      isEditing ? `/api/admin/posts/${post!.id}` : "/api/admin/posts",
      {
        method: isEditing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          thumbnail,
          description,
          videoLink,
          published,
          publishDate,
        }),
      }
    );

    if (res.ok) {
      router.push("/admin/posts");
      router.refresh();
    } else {
      const body = await res.json().catch(() => ({}));
      setError(body.error ?? "Failed to save post");
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <label className="block">
        <span className="mb-1 block text-xs text-white/60">Name</span>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border border-white/20 bg-transparent px-3 py-2 text-sm text-white outline-none focus:border-white/50"
        />
      </label>

      <label className="block">
        <span className="mb-1 block text-xs text-white/60">
          Thumbnail path
        </span>
        <input
          type="text"
          value={thumbnail}
          onChange={(e) => setThumbnail(e.target.value)}
          className="w-full border border-white/20 bg-transparent px-3 py-2 text-sm text-white outline-none focus:border-white/50"
        />

        <ImageUploadButton onUploaded={setThumbnail} />

        {thumbnail && (
          <div className="relative mt-3 aspect-video w-full max-w-xs overflow-hidden bg-white/5">
            <Image
              src={thumbnail}
              alt="Thumbnail preview"
              fill
              className="object-cover"
            />
          </div>
        )}
      </label>

      <label className="block">
        <span className="mb-1 block text-xs text-white/60">Description</span>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
          className="w-full border border-white/20 bg-transparent px-3 py-2 text-sm text-white outline-none focus:border-white/50"
        />
      </label>

      <label className="block">
        <span className="mb-1 block text-xs text-white/60">
          Video link (YouTube or Vimeo)
        </span>
        <input
          type="text"
          value={videoLink}
          onChange={(e) => setVideoLink(e.target.value)}
          placeholder="https://vimeo.com/123456789 or https://youtu.be/abc123"
          className="w-full border border-white/20 bg-transparent px-3 py-2 text-sm text-white outline-none focus:border-white/50"
        />
      </label>

      <label className="block">
        <span className="mb-1 block text-xs text-white/60">Publish date</span>
        <input
          type="date"
          value={publishDate}
          onChange={(e) => setPublishDate(e.target.value)}
          className="w-full border border-white/20 bg-transparent px-3 py-2 text-sm text-white outline-none focus:border-white/50"
        />
      </label>

      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={published}
          onChange={(e) => setPublished(e.target.checked)}
        />
        <span className="text-sm text-white">Published</span>
      </label>

      {error && <p className="text-sm text-red-400">{error}</p>}

      <div className="flex items-center gap-4 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="bg-white px-5 py-2 text-sm font-semibold text-black transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {submitting ? "Saving…" : isEditing ? "Save changes" : "Create post"}
        </button>
      </div>
    </form>
  );
}
