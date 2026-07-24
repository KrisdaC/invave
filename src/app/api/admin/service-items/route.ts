import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAdminAuthenticated } from "@/lib/adminSession";

type ServiceItemInput = {
  id: string;
  label: string;
  icon: string;
};

export async function PUT(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const items: ServiceItemInput[] = Array.isArray(body.items)
    ? body.items
    : [];

  for (const item of items) {
    if (
      typeof item.id !== "string" ||
      typeof item.label !== "string" ||
      !item.label.trim() ||
      typeof item.icon !== "string" ||
      !item.icon.trim()
    ) {
      return NextResponse.json(
        { error: "Each item requires label and icon" },
        { status: 400 }
      );
    }
  }

  const updated = await prisma.$transaction(
    items.map((item, index) =>
      prisma.serviceItem.update({
        where: { id: item.id },
        data: {
          label: item.label,
          icon: item.icon,
          order: index,
        },
      })
    )
  );

  return NextResponse.json(updated);
}
