import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PostCard from "@/components/PostCard";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

function GridIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
      <rect x="3" y="3" width="7" height="7" stroke="black" strokeWidth="1.5" />
      <rect x="14" y="3" width="7" height="7" stroke="black" strokeWidth="1.5" />
      <rect x="3" y="14" width="7" height="7" stroke="black" strokeWidth="1.5" />
      <rect x="14" y="14" width="7" height="7" stroke="black" strokeWidth="1.5" />
    </svg>
  );
}

export default async function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [home, post, publishedPosts] = await Promise.all([
    prisma.homeContent.findUniqueOrThrow({ where: { id: 1 } }),
    prisma.post.findUnique({ where: { id } }),
    prisma.post.findMany({
      where: { published: true },
      orderBy: { publishDate: "desc" },
      select: { id: true, name: true, thumbnail: true },
    }),
  ]);

  if (!post || !post.published) {
    notFound();
  }

  const currentIndex = publishedPosts.findIndex((p) => p.id === post.id);
  const prevPost = currentIndex > 0 ? publishedPosts[currentIndex - 1] : null;
  const nextPost =
    currentIndex >= 0 && currentIndex < publishedPosts.length - 1
      ? publishedPosts[currentIndex + 1]
      : null;

  return (
    <>
      <Navbar />

      <section className="w-full bg-neutral-100">
        <div className="py-6">
          <div className="mx-auto w-fit bg-black px-8 py-3">
            <h1 className="text-center text-sm font-bold uppercase tracking-[0.15em] text-white sm:text-base">
              {post.name}
            </h1>
          </div>
        </div>

        <div className="mx-auto max-w-5xl px-6 py-10 sm:px-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.4fr_1fr]">
            <PostCard
              title={post.name}
              poster={post.thumbnail}
              videoProvider={post.videoProvider}
              videoId={post.videoId}
            />
            <div className="border-t border-neutral-300 pt-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="text-sm leading-relaxed text-neutral-600">
                {post.description}
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-neutral-300">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6 sm:px-10">
            {prevPost ? (
              <Link
                href={`/portfolio/${prevPost.id}`}
                className="flex items-center gap-3"
              >
                <div className="relative h-10 w-16 overflow-hidden bg-black">
                  <Image
                    src={prevPost.thumbnail}
                    alt={prevPost.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <span className="text-xs font-bold tracking-[0.2em] text-black">
                  PREV
                </span>
              </Link>
            ) : (
              <div />
            )}

            <Link href="/portfolio" aria-label="Back to portfolio">
              <GridIcon />
            </Link>

            {nextPost ? (
              <Link
                href={`/portfolio/${nextPost.id}`}
                className="flex items-center gap-3"
              >
                <span className="text-xs font-bold tracking-[0.2em] text-black">
                  NEXT
                </span>
                <div className="relative h-10 w-16 overflow-hidden bg-black">
                  <Image
                    src={nextPost.thumbnail}
                    alt={nextPost.name}
                    fill
                    className="object-cover"
                  />
                </div>
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      </section>

      <Footer
        aboutText={home.footerAbout}
        email={home.footerEmail}
        socialVimeoUrl={home.socialVimeoUrl}
        socialInstagramUrl={home.socialInstagramUrl}
        socialFacebookUrl={home.socialFacebookUrl}
      />
    </>
  );
}
