import { notFound } from "next/navigation";
import { connectDB } from "@/lib/db";
import Post from "@/models/Post";
import { auth } from "@/lib/auth";
import { format } from "date-fns";
import LikeButton from "@/components/ui/LikeButton";
import CommentSection from "@/components/ui/CommentSection";
import Link from "next/link";

async function getPost(slug: string) {
  await connectDB();
  return Post.findOne({ slug }).populate("author", "name email avatar").lean();
}

export default async function PostPage({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug) as any;
  if (!post || post.status === "draft") notFound();

  const session = await auth();
  const userId = session?.user?.id;
  const isAuthor = userId === post.author._id.toString();
  const liked = userId ? post.likes.map(String).includes(userId) : false;

  return (
    <article className="fade-up" style={{ maxWidth: "720px", margin: "0 auto" }}>
      {/* Cover image */}
      {post.coverImage && (
        <div style={{ margin: "0 0 2.5rem", borderRadius: "var(--radius-lg)", overflow: "hidden", boxShadow: "var(--shadow-lg)" }}>
          <img src={post.coverImage} alt={post.title}
            style={{ width: "100%", height: "400px", objectFit: "cover", display: "block" }} />
        </div>
      )}

      {/* Article header */}
      <header style={{ marginBottom: "2.5rem", paddingBottom: "2rem", borderBottom: "1px solid var(--border)" }}>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "1rem" }}>
          {post.tags.map((tag: string) => (
            <span key={tag} className="badge badge-tag">{tag}</span>
          ))}
        </div>

        <h1 style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)", fontWeight: 700, lineHeight: 1.15, marginBottom: "1rem" }}>
          {post.title}
        </h1>

        <p style={{ fontSize: "1.125rem", color: "var(--ink-muted)", fontStyle: "italic", lineHeight: 1.6, marginBottom: "1.5rem" }}>
          {post.excerpt}
        </p>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.875rem" }}>
            <div style={{
              width: "40px", height: "40px", borderRadius: "50%",
              background: "var(--accent)", color: "#fff",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "1rem",
            }}>
              {post.author.name[0].toUpperCase()}
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: "0.9rem", fontFamily: "'Inter', sans-serif" }}>
                {post.author.name}
              </div>
              <div style={{ fontSize: "0.78rem", color: "var(--ink-faint)", fontFamily: "'Inter', sans-serif" }}>
                {format(new Date(post.createdAt), "MMMM d, yyyy")}
                {post.updatedAt !== post.createdAt && " · Updated"}
              </div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <span style={{ fontSize: "0.8rem", fontFamily: "'Inter', sans-serif", color: "var(--ink-faint)" }}>
              {post.commentsCount} comments
            </span>
            {isAuthor && (
              <Link href={`/editor/${post._id}`} className="btn btn-secondary">
                Edit Post
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Article body */}
      <div
        className="prose"
        style={{ marginBottom: "3rem" }}
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      {/* Footer actions */}
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "1.5rem",
        background: "var(--parchment)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-lg)",
        marginBottom: "3rem",
      }}>
        <div>
          <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "1rem", fontStyle: "italic", color: "var(--ink-soft)", marginBottom: "0.25rem" }}>
            Did you enjoy this article?
          </p>
          <p style={{ fontSize: "0.8rem", fontFamily: "'Inter', sans-serif", color: "var(--ink-faint)" }}>
            Show your appreciation with a like
          </p>
        </div>
        <LikeButton postId={post._id.toString()} initialLikes={post.likes.length} initialLiked={liked} />
      </div>

      {/* Divider */}
      <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2rem" }}>
        <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
        <p className="section-eyebrow">Discussion</p>
        <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
      </div>

      <CommentSection postId={post._id.toString()} />
    </article>
  );
}
