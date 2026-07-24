import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PostThumbnail from "@/components/PostThumbnail";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function PortfolioPage() {
  const [home, posts] = await Promise.all([
    prisma.homeContent.findUniqueOrThrow({ where: { id: 1 } }),
    prisma.post.findMany({
      where: { published: true },
      orderBy: { publishDate: "desc" },
    }),
  ]);

  return (
    <>
      <Navbar />

      <section className="w-full bg-black py-20 lg:py-28">
        <div className="mx-auto max-w-[1700px] px-8 lg:px-20">
          <h1 className="mb-12 text-center text-2xl font-semibold tracking-[0.3em] text-white lg:mb-16 lg:text-3xl">
            PORTFOLIO
          </h1>

          {posts.length === 0 ? (
            <p className="text-center text-white/60">No posts published yet.</p>
          ) : (
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
              {posts.map((post) => (
                <Link
                  key={post.id}
                  href={`/portfolio/${post.id}`}
                  className="flex flex-col gap-4"
                >
                  <PostThumbnail title={post.name} poster={post.thumbnail} />
                  <div>
                    <h2 className="mb-1 text-lg font-semibold text-white">
                      {post.name}
                    </h2>
                    <p className="text-sm leading-relaxed text-white/60">
                      {post.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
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
