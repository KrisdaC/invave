import { prisma } from "@/lib/prisma";
import HomeSettingsForm from "@/components/admin/HomeSettingsForm";
import ServiceItemsForm from "@/components/admin/ServiceItemsForm";

export default async function AdminHomepagePage() {
  const [home, serviceItems] = await Promise.all([
    prisma.homeContent.findUniqueOrThrow({ where: { id: 1 } }),
    prisma.serviceItem.findMany({ orderBy: { order: "asc" } }),
  ]);

  return (
    <>
      <HomeSettingsForm home={home} />
      <ServiceItemsForm items={serviceItems} />
    </>
  );
}
