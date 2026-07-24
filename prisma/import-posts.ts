import { PrismaPg } from "@prisma/adapter-pg";
import { parse } from "csv-parse/sync";
import { readFileSync } from "node:fs";
import { mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { PrismaClient } from "../src/generated/prisma/client";
import { parseVideoUrl } from "../src/lib/video";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

type Row = {
  id: string;
  title: string;
  date: string;
  categories: string;
  video_url: string;
  featured_image: string;
};

async function downloadImage(url: string, destDir: string, baseName: string) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buffer = Buffer.from(await res.arrayBuffer());
  const ext = path.extname(new URL(url).pathname) || ".jpg";
  const filename = `${baseName}${ext}`;
  await writeFile(path.join(destDir, filename), buffer);
  return filename;
}

async function mapWithConcurrency<T, R>(
  items: T[],
  limit: number,
  fn: (item: T) => Promise<R>
): Promise<R[]> {
  const results: R[] = new Array(items.length);
  let cursor = 0;
  async function worker() {
    while (cursor < items.length) {
      const index = cursor++;
      results[index] = await fn(items[index]);
    }
  }
  await Promise.all(Array.from({ length: limit }, worker));
  return results;
}

async function main() {
  const csvPath = path.join(
    process.cwd(),
    "public/uploads/portfolio_posts.csv"
  );
  const csvContent = readFileSync(csvPath, "utf-8").replace(/^﻿/, "");
  const rows: Row[] = parse(csvContent, {
    columns: true,
    skip_empty_lines: true,
  });

  const uploadDir = path.join(process.cwd(), "public", "uploads", "posts");
  await mkdir(uploadDir, { recursive: true });
  const existingFiles = await readdir(uploadDir);

  const skipped: string[] = [];
  const validRows = rows.filter((row) => {
    if (!row.video_url?.trim()) {
      skipped.push(`${row.id} — ${row.title} (no video URL)`);
      return false;
    }
    return true;
  });

  console.log(
    `Found ${rows.length} rows, ${validRows.length} with a video URL, ${skipped.length} skipped.`
  );
  if (skipped.length) {
    console.log("Skipped (no video):\n" + skipped.join("\n"));
  }

  let imported = 0;
  let failed = 0;
  let reused = 0;

  await mapWithConcurrency(validRows, 8, async (row) => {
    const parsed = parseVideoUrl(row.video_url);
    if (!parsed) {
      console.warn(
        `[skip] Could not parse video URL for ${row.id} — ${row.title}: ${row.video_url}`
      );
      failed++;
      return;
    }

    let thumbnailPath: string;
    const existingFilename = existingFiles.find((f) => f.startsWith(`${row.id}.`));
    if (existingFilename) {
      thumbnailPath = `/uploads/posts/${existingFilename}`;
      reused++;
    } else {
      try {
        const filename = await downloadImage(row.featured_image, uploadDir, row.id);
        thumbnailPath = `/uploads/posts/${filename}`;
      } catch (error) {
        console.warn(
          `[skip] Failed to download thumbnail for ${row.id} — ${row.title}: ${error}`
        );
        failed++;
        return;
      }
    }

    const publishDate = new Date(row.date);

    await prisma.post.upsert({
      where: { id: row.id },
      update: {
        name: row.title,
        thumbnail: thumbnailPath,
        description: row.categories || "",
        videoProvider: parsed.provider,
        videoId: parsed.id,
        published: true,
        publishDate,
      },
      create: {
        id: row.id,
        name: row.title,
        thumbnail: thumbnailPath,
        description: row.categories || "",
        videoProvider: parsed.provider,
        videoId: parsed.id,
        published: true,
        publishDate,
      },
    });

    imported++;
    console.log(`[${imported}/${validRows.length}] ${row.title}`);
  });

  console.log(
    `\nDone. Imported ${imported} (${reused} reused existing local thumbnails), failed ${failed}, skipped ${skipped.length}.`
  );
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
