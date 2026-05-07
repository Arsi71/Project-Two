import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import Comment from "@/models/Comment";
import Post from "@/models/Post";

type Params = { params: { id: string } };

export async function GET(_: NextRequest, { params }: Params) {
  await connectDB();
  const comments = await Comment.find({ post: params.id })
    .populate("author", "name avatar")
    .sort({ createdAt: -1 });
  return NextResponse.json(comments);
}

export async function POST(req: NextRequest, { params }: Params) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { content } = await req.json();
  if (!content) return NextResponse.json({ error: "Content required" }, { status: 400 });

  await connectDB();
  const comment = await Comment.create({ post: params.id, author: session.user.id as any, content });
  await Post.findByIdAndUpdate(params.id, { $inc: { commentsCount: 1 } });
  await comment.populate("author", "name avatar");
  return NextResponse.json(comment, { status: 201 });
}
