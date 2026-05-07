import { auth } from "@/lib/auth";
import { redirect, notFound } from "next/navigation";
import { connectDB } from "@/lib/db";
import Post from "@/models/Post";
import PostEditor from "@/components/editor/PostEditor";

export default async function EditPostPage({ params }: { params: { id: string } }) {
  const session = await auth();
  if (!session?.user || (session.user as any).role !== "author") redirect("/login");

  await connectDB();
  const post = await Post.findById(params.id).lean() as any;
  if (!post || post.author.toString() !== session.user.id) notFound();

  return <PostEditor post={{ ...post, _id: post._id.toString(), author: post.author.toString() }} />;
}
