import { prisma } from "@/lib/prisma";
import AboutSettingsForm from "@/components/admin/AboutSettingsForm";

export default async function AdminAboutPage() {
  const about = await prisma.aboutContent.findUniqueOrThrow({
    where: { id: 1 },
  });

  return <AboutSettingsForm about={about} />;
}
