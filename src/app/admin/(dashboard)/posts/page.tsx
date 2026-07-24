import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import DeletePostButton from "@/components/admin/DeletePostButton";

export default async function AdminPostsPage() {
  const posts = await prisma.post.findMany({
    orderBy: { publishDate: "desc" },
  });

  return (
    <section className="border border-white/10 p-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xs font-bold tracking-[0.25em] text-white">
          POSTS
        </h2>
        <Link
          href="/admin/posts/new"
          className="bg-white px-4 py-2 text-xs font-semibold text-black hover:opacity-90"
        >
          New Post
        </Link>
      </div>

      {posts.length === 0 ? (
        <p className="text-sm text-white/60">No posts yet.</p>
      ) : (
        <table className="w-full text-left text-sm text-white">
          <thead>
            <tr className="border-b border-white/10 text-xs text-white/50">
              <th className="py-2 pr-4 font-normal">Thumbnail</th>
              <th className="py-2 pr-4 font-normal">Name</th>
              <th className="py-2 pr-4 font-normal">Status</th>
              <th className="py-2 pr-4 font-normal">Publish date</th>
              <th className="py-2 font-normal">Actions</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post.id} className="border-b border-white/5">
                <td className="py-3 pr-4">
                  <div className="relative h-12 w-20 overflow-hidden bg-white/5">
                    <Image
                      src={post.thumbnail}
                      alt={post.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                </td>
                <td className="py-3 pr-4">{post.name}</td>
                <td className="py-3 pr-4">
                  {post.published ? (
                    <span className="text-green-400">Published</span>
                  ) : (
                    <span className="text-white/50">Draft</span>
                  )}
                </td>
                <td className="py-3 pr-4 text-white/70">
                  {new Date(post.publishDate).toLocaleDateString()}
                </td>
                <td className="py-3">
                  <div className="flex items-center gap-4">
                    <Link
                      href={`/admin/posts/${post.id}`}
                      className="text-xs font-semibold text-white/70 hover:text-white"
                    >
                      Edit
                    </Link>
                    <DeletePostButton id={post.id} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
