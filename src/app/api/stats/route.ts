import { NextRequest, NextResponse } from "next/server";
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { join } from "path";

const FILE = join(process.cwd(), "data", "stats.json");

function read(): { visitors: number; likes: number } {
  try {
    return JSON.parse(readFileSync(FILE, "utf-8"));
  } catch {
    return { visitors: 0, likes: 0 };
  }
}

function save(data: { visitors: number; likes: number }) {
  const dir = join(process.cwd(), "data");
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  writeFileSync(FILE, JSON.stringify(data));
}

export async function GET() {
  return NextResponse.json(read());
}

export async function POST(req: NextRequest) {
  const { action } = await req.json();
  const stats = read();
  if (action === "visit") stats.visitors++;
  if (action === "like") stats.likes++;
  save(stats);
  return NextResponse.json(stats);
}
