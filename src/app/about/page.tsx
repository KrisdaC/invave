import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AboutHero from "@/components/AboutHero";
import AboutSection from "@/components/AboutSection";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const [about, home] = await Promise.all([
    prisma.aboutContent.findUniqueOrThrow({ where: { id: 1 } }),
    prisma.homeContent.findUniqueOrThrow({ where: { id: 1 } }),
  ]);

  return (
    <>
      <Navbar />
      <AboutHero heroImage={about.heroImage} />
      <AboutSection sectionImage={about.sectionImage} text={about.text} />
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
