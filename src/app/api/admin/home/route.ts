import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAdminAuthenticated } from "@/lib/adminSession";

const REQUIRED_FIELDS = [
  "heroImage",
  "description",
  "showreelPoster",
  "showreelVimeoId",
  "footerAbout",
  "footerEmail",
  "socialVimeoUrl",
  "socialInstagramUrl",
  "socialFacebookUrl",
] as const;

export async function PUT(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const data: Record<string, string> = {};

  for (const field of REQUIRED_FIELDS) {
    const value = body[field];
    if (typeof value !== "string" || !value.trim()) {
      return NextResponse.json(
        { error: `${field} is required` },
        { status: 400 }
      );
    }
    data[field] = value;
  }

  const updated = await prisma.homeContent.update({
    where: { id: 1 },
    data,
  });
  return NextResponse.json(updated);
}
