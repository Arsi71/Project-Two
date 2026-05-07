import Link from "next/link";
import { connectDB } from "@/lib/db";
import Post from "@/models/Post";
import { format } from "date-fns";

export default async function SearchPage({ searchParams }: { searchParams: { q?: string } }) {
  const q = searchParams.q || "";
  let posts: any[] = [];

  if (q) {
    await connectDB();
    posts = await Post.find({ status: "published", $text: { $search: q } })
      .populate("author", "name")
      .select("title slug excerpt author tags createdAt likes commentsCount")
      .sort({ score: { $meta: "textScore" } })
      .limit(20)
      .lean();
  }

  return (
    <div className="fade-up">
      {/* Header */}
      <div style={{ marginBottom: "2.5rem", paddingBottom: "2rem", borderBottom: "1px solid var(--border)" }}>
        <p className="section-eyebrow" style={{ marginBottom: "0.5rem" }}>Search</p>
        <h1 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "1.25rem" }}>
          {q ? `Results for "${q}"` : "Search The Inkwell"}
        </h1>
        <form style={{ display: "flex", gap: "0.75rem", maxWidth: "520px" }}>
          <input name="q" defaultValue={q} className="input" placeholder="Search articles, topics, authors…" style={{ flex: 1 }} />
          <button type="submit" className="btn btn-primary">Search</button>
        </form>
      </div>

      {/* Results */}
      {q && posts.length === 0 && (
        <div style={{ textAlign: "center", padding: "4rem 2rem", color: "var(--ink-muted)" }}>
          <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>🔍</div>
          <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.25rem", marginBottom: "0.5rem" }}>
            No results found
          </p>
          <p style={{ fontSize: "0.9rem", fontStyle: "italic" }}>
            Try different keywords or browse all articles on the{" "}
            <Link href="/" style={{ color: "var(--accent)" }}>home page</Link>.
          </p>
        </div>
      )}

      {posts.length > 0 && (
        <>
          <p style={{ fontSize: "0.85rem", fontFamily: "'Inter', sans-serif", color: "var(--ink-faint)", marginBottom: "1.25rem" }}>
            {posts.length} article{posts.length !== 1 ? "s" : ""} found
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {posts.map((post) => (
              <Link key={post._id.toString()} href={`/posts/${post.slug}`}>
                <article style={{
                  background: "#fff",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius-lg)",
                  padding: "1.5rem",
                  boxShadow: "var(--shadow-sm)",
                  transition: "box-shadow 0.2s, transform 0.2s",
                  cursor: "pointer",
                  display: "flex",
                  gap: "1.5rem",
                  alignItems: "flex-start",
                }}>
                  <div style={{
                    width: "4px", minHeight: "60px", borderRadius: "2px",
                    background: "linear-gradient(180deg, var(--accent), var(--gold))",
                    flexShrink: 0,
                  }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", marginBottom: "0.5rem" }}>
                      {post.tags.slice(0, 3).map((tag: string) => (
                        <span key={tag} className="badge badge-tag">{tag}</span>
                      ))}
                    </div>
                    <h2 style={{ fontSize: "1.125rem", fontWeight: 700, marginBottom: "0.4rem", color: "var(--ink)" }}>
                      {post.title}
                    </h2>
                    <p style={{ color: "var(--ink-muted)", fontSize: "0.875rem", lineHeight: 1.6, marginBottom: "0.75rem" }}>
                      {post.excerpt}
                    </p>
                    <div style={{ display: "flex", gap: "1rem", fontSize: "0.75rem", fontFamily: "'Inter', sans-serif", color: "var(--ink-faint)" }}>
                      <span>{post.author.name}</span>
                      <span>·</span>
                      <span>{format(new Date(post.createdAt), "MMM d, yyyy")}</span>
                      <span>·</span>
                      <span>❤️ {post.likes?.length ?? 0}</span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </>
      )}

      {!q && (
        <div style={{ textAlign: "center", padding: "4rem 2rem", color: "var(--ink-muted)" }}>
          <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.25rem", fontStyle: "italic" }}>
            Enter a keyword above to search through all published articles.
          </p>
        </div>
      )}
    </div>
  );
}
