import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { connectDB } from "@/lib/db";
import Post from "@/models/Post";
import Link from "next/link";
import DeletePostButton from "@/components/ui/DeletePostButton";
import { format } from "date-fns";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user || (session.user as any).role !== "author") redirect("/login");

  await connectDB();
  const posts = await Post.find({ author: session.user.id }).sort({ createdAt: -1 }).lean() as any[];

  const published = posts.filter((p) => p.status === "published");
  const drafts = posts.filter((p) => p.status === "draft");
  const totalLikes = posts.reduce((sum, p) => sum + p.likes.length, 0);
  const totalComments = posts.reduce((sum, p) => sum + p.commentsCount, 0);

  return (
    <div className="fade-up">
      {/* Header */}
      <div style={{ marginBottom: "2.5rem", paddingBottom: "2rem", borderBottom: "1px solid var(--border)" }}>
        <p className="section-eyebrow" style={{ marginBottom: "0.5rem" }}>Author Dashboard</p>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem" }}>
          <h1 style={{ fontSize: "2rem", fontWeight: 700 }}>
            Welcome back, {session.user.name?.split(" ")[0]}
          </h1>
          <Link href="/editor" className="btn btn-primary">+ New Article</Link>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "1rem", marginBottom: "2.5rem" }}>
        {[
          { label: "Total Articles", value: posts.length },
          { label: "Published",      value: published.length },
          { label: "Drafts",         value: drafts.length },
          { label: "Total Likes",    value: totalLikes },
          { label: "Total Comments", value: totalComments },
        ].map(({ label, value }) => (
          <div key={label} style={{
            background: "#fff",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-lg)",
            padding: "1.25rem 1.5rem",
            boxShadow: "var(--shadow-sm)",
          }}>
            <div style={{ fontSize: "1.875rem", fontFamily: "'Playfair Display', serif", fontWeight: 700, color: "var(--accent)", lineHeight: 1 }}>
              {value}
            </div>
            <div style={{ fontSize: "0.75rem", fontFamily: "'Inter', sans-serif", color: "var(--ink-faint)", marginTop: "0.35rem", letterSpacing: "0.05em", textTransform: "uppercase" }}>
              {label}
            </div>
          </div>
        ))}
      </div>

      {/* Posts list */}
      {posts.length === 0 ? (
        <div style={{ textAlign: "center", padding: "4rem 2rem", background: "#fff", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)" }}>
          <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>✍️</div>
          <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.25rem", marginBottom: "0.5rem" }}>
            Your story starts here
          </p>
          <p style={{ color: "var(--ink-muted)", fontSize: "0.9rem", marginBottom: "1.5rem" }}>
            You haven&apos;t written any articles yet.
          </p>
          <Link href="/editor" className="btn btn-primary">Write Your First Article</Link>
        </div>
      ) : (
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.25rem" }}>
            <p className="section-eyebrow">All Articles</p>
            <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {posts.map((post) => (
              <div key={post._id.toString()} style={{
                background: "#fff",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-lg)",
                padding: "1.25rem 1.5rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "1rem",
                flexWrap: "wrap",
                boxShadow: "var(--shadow-sm)",
                transition: "box-shadow 0.15s",
              }}>
                <div style={{ flex: 1, minWidth: "200px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.35rem", flexWrap: "wrap" }}>
                    <span className={`badge badge-${post.status}`}>{post.status}</span>
                    <h2 style={{ fontSize: "1rem", fontWeight: 600, color: "var(--ink)" }}>{post.title}</h2>
                  </div>
                  <div style={{ display: "flex", gap: "1.25rem", fontSize: "0.75rem", fontFamily: "'Inter', sans-serif", color: "var(--ink-faint)" }}>
                    <span>{format(new Date(post.createdAt), "MMM d, yyyy")}</span>
                    <span>❤️ {post.likes.length}</span>
                    <span>💬 {post.commentsCount}</span>
                    {post.tags.length > 0 && (
                      <span>🏷 {post.tags.slice(0, 2).join(", ")}</span>
                    )}
                  </div>
                </div>

                <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                  {post.status === "published" && (
                    <Link href={`/posts/${post.slug}`} className="btn btn-ghost" style={{ fontSize: "0.75rem" }}>
                      View ↗
                    </Link>
                  )}
                  <Link href={`/editor/${post._id}`} className="btn btn-secondary" style={{ fontSize: "0.75rem" }}>
                    Edit
                  </Link>
                  <DeletePostButton postId={post._id.toString()} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
