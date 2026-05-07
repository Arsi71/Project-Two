import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import Post from "@/models/Post";
import Comment from "@/models/Comment";

type Params = { params: { id: string } };

export async function GET(_: NextRequest, { params }: Params) {
  await connectDB();
  const post = await Post.findById(params.id).populate("author", "name email avatar");
  if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(post);
}

export async function PATCH(req: NextRequest, { params }: Params) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await connectDB();
  const post = await Post.findById(params.id);
  if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (post.author.toString() !== session.user.id)
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const updates = await req.json();
  Object.assign(post, updates);
  await post.save();
  return NextResponse.json(post);
}

export async function DELETE(_: NextRequest, { params }: Params) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await connectDB();
  const post = await Post.findById(params.id);
  if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (post.author.toString() !== session.user.id)
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  await Promise.all([post.deleteOne(), Comment.deleteMany({ post: params.id })]);
  return NextResponse.json({ success: true });
}
