import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAdminAuthenticated } from "@/lib/adminSession";
import { parseVideoUrl } from "@/lib/video";

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await request.json();
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const thumbnail =
    typeof body.thumbnail === "string" ? body.thumbnail.trim() : "";
  const description =
    typeof body.description === "string" ? body.description.trim() : "";
  const videoLink =
    typeof body.videoLink === "string" ? body.videoLink.trim() : "";
  const published = Boolean(body.published);
  const publishDateInput =
    typeof body.publishDate === "string" ? body.publishDate : "";

  if (!name || !thumbnail || !description || !videoLink) {
    return NextResponse.json(
      { error: "name, thumbnail, description, and videoLink are required" },
      { status: 400 }
    );
  }

  const parsed = parseVideoUrl(videoLink);
  if (!parsed) {
    return NextResponse.json(
      { error: "Could not find a YouTube or Vimeo video ID in that link" },
      { status: 400 }
    );
  }

  const publishDate = publishDateInput ? new Date(publishDateInput) : new Date();
  if (Number.isNaN(publishDate.getTime())) {
    return NextResponse.json({ error: "Invalid publish date" }, { status: 400 });
  }

  try {
    const post = await prisma.post.update({
      where: { id },
      data: {
        name,
        thumbnail,
        description,
        videoProvider: parsed.provider,
        videoId: parsed.id,
        published,
        publishDate,
      },
    });
    return NextResponse.json(post);
  } catch {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  try {
    await prisma.post.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }
}
