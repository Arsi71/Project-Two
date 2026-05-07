import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import PostEditor from "@/components/editor/PostEditor";

export default async function NewPostPage() {
  const session = await auth();
  if (!session?.user || (session.user as any).role !== "author") redirect("/login");
  return <PostEditor />;
}
