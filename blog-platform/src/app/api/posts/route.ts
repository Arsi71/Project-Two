import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import Post from "@/models/Post";
import slugify from "slugify";

export async function GET(req: NextRequest) {
  await connectDB();
  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status");
  const authorId = searchParams.get("author");

  const query: any = {};
  if (status) query.status = status;
  if (authorId) query.author = authorId;

  const posts = await Post.find(query)
    .populate("author", "name email avatar")
    .sort({ createdAt: -1 })
    .lean();

  return NextResponse.json(posts);
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user || (session.user as any).role !== "author")
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { title, content, excerpt, coverImage, status, tags } = await req.json();
  if (!title || !content || !excerpt)
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });

  await connectDB();
  const slug = slugify(title, { lower: true, strict: true }) + "-" + Date.now();

  const post = await Post.create({
    title,
    slug,
    content,
    excerpt,
    coverImage,
    author: session.user.id as any,
    status: status || "draft",
    tags: tags || [],
  });

  return NextResponse.json(post, { status: 201 });
}
