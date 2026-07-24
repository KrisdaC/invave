import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import PostForm from "@/components/admin/PostForm";

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await prisma.post.findUnique({ where: { id } });

  if (!post) {
    notFound();
  }

  return (
    <section className="border border-white/10 p-6">
      <h2 className="mb-6 text-xs font-bold tracking-[0.25em] text-white">
        EDIT POST
      </h2>
      <PostForm post={post} />
    </section>
  );
}
