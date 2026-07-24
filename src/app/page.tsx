import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Description from "@/components/Description";
import Showreel from "@/components/Showreel";
import OurWork from "@/components/OurWork";
import OurServices from "@/components/OurServices";
import Footer from "@/components/Footer";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [home, posts, serviceItems] = await Promise.all([
    prisma.homeContent.findUniqueOrThrow({ where: { id: 1 } }),
    prisma.post.findMany({
      where: { published: true },
      orderBy: { publishDate: "desc" },
      take: 6,
    }),
    prisma.serviceItem.findMany({ orderBy: { order: "asc" } }),
  ]);

  const workItems = posts.map((post) => ({
    id: post.id,
    title: post.name,
    poster: post.thumbnail,
    videoProvider: post.videoProvider,
    videoId: post.videoId,
  }));

  return (
    <>
      <Navbar />
      <Hero heroImage={home.heroImage} />
      <Description text={home.description} />
      <Showreel poster={home.showreelPoster} vimeoId={home.showreelVimeoId} />
      <OurWork items={workItems} />
      <OurServices items={serviceItems} />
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
