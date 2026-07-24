import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.homeContent.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      heroImage: "/images/home/banner.jpg",
      description:
        "Driven by passion. Defined by storytelling. We are Invave, a multimedia production house that turns ideas into impactful visual experiences. From the very first spark to the final cut, we craft content that truly connects.",
      showreelPoster: "/images/home/showreel.jpg",
      showreelVimeoId: "903784908",
      footerAbout:
        "We believe in storytelling that hits home, ensuring every project stirs emotions and connects with people. From concept development to full-scale production, we handle every step in-house, bringing ideas to life with precision and creativity. Whether it's a film, series, advertising, or a media unlimited format, we ensure every detail is covered, from script to final cut.",
      footerEmail: "invave.film@gmail.com",
      socialVimeoUrl: "https://vimeo.com/invave",
      socialInstagramUrl: "https://www.instagram.com/invave.film/",
      socialFacebookUrl: "https://www.facebook.com/invavefilm",
    },
  });

  const serviceItems = [
    {
      id: "service-1",
      label: "Scripting / Screenplay",
      icon: "/images/home/scripting-logo.png",
    },
    {
      id: "service-2",
      label: "Storyboard",
      icon: "/images/home/storyboard-logo.png",
    },
    {
      id: "service-3",
      label: "Content Pillar",
      icon: "/images/home/contentpillar-logo.png",
    },
    {
      id: "service-4",
      label: "Full-Production Service",
      icon: "/images/home/fullproductionservice-logo.png",
    },
  ];
  for (const [index, item] of serviceItems.entries()) {
    await prisma.serviceItem.upsert({
      where: { id: item.id },
      update: {},
      create: { ...item, order: index },
    });
  }

  await prisma.aboutContent.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      heroImage: "/images/about/hero.jpg",
      sectionImage: "/images/about/section.jpg",
      text: "INVAVE was founded in 2022. We are a group of the next generation with a passion for the world of content. INVAVE works as a complex wave but communicates easily to the deepest part of people.   We believe in storytelling that hits home, ensuring every project stirs emotions and connects with people. From concept development to full-scale production, we handle every step in-house, bringing ideas to life with precision and creativity. Whether it's a film, series, advertising, or a media unlimited format, we ensure every detail is covered, from script to final cut.",
    },
  });
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
