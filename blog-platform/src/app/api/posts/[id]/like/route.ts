import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import Post from "@/models/Post";

export async function POST(_: NextRequest, { params }: { params: { id: string } }) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await connectDB();
  const post = await Post.findById(params.id);
  if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const userId = session.user.id;
  const liked = post.likes.map(String).includes(userId);

  if (liked) {
    post.likes = post.likes.filter((id) => id.toString() !== userId) as any;
  } else {
    post.likes.push(userId as any);
  }

  await post.save();
  return NextResponse.json({ likes: post.likes.length, liked: !liked });
}
