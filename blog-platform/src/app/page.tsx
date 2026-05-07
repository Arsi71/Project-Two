import Link from "next/link";
import { connectDB } from "@/lib/db";
import Post from "@/models/Post";
import { IPost } from "@/types";
import { format } from "date-fns";

async function getPosts(): Promise<IPost[]> {
  await connectDB();
  return Post.find({ status: "published" })
    .populate("author", "name")
    .sort({ createdAt: -1 })
    .lean() as any;
}

export default async function HomePage() {
  const posts = await getPosts();
  const [featured, ...rest] = posts;

  return (
    <div className="fade-up">
      {/* Page header */}
      <div style={{ textAlign: "center", marginBottom: "3rem", paddingBottom: "2rem", borderBottom: "1px solid var(--border)" }}>
        <p className="section-eyebrow" style={{ marginBottom: "0.75rem" }}>Welcome to The Inkwell</p>
        <h1 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 700, lineHeight: 1.15, marginBottom: "1rem" }}>
          Stories Worth Reading
        </h1>
        <p style={{ color: "var(--ink-muted)", fontSize: "1.0625rem", maxWidth: "520px", margin: "0 auto 1.5rem", fontStyle: "italic" }}>
          Thoughtful writing on technology, culture, and the ideas that shape our world.
        </p>
        <form action="/search" style={{ display: "flex", gap: "0.5rem", maxWidth: "380px", margin: "0 auto" }}>
          <input name="q" className="input" placeholder="Search articles…" style={{ flex: 1 }} />
          <button type="submit" className="btn btn-primary">Search</button>
        </form>
      </div>

      {posts.length === 0 && (
        <div style={{ textAlign: "center", padding: "5rem 0", color: "var(--ink-muted)" }}>
          <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>✍️</div>
          <p style={{ fontStyle: "italic", fontSize: "1.125rem" }}>No stories published yet. Check back soon.</p>
        </div>
      )}

      {/* Featured post */}
      {featured && (
        <div style={{ marginBottom: "3rem" }}>
          <p className="section-eyebrow" style={{ marginBottom: "1rem" }}>Featured Story</p>
          <Link href={`/posts/${featured.slug}`}>
            <article style={{
              background: "#fff",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-lg)",
              overflow: "hidden",
              boxShadow: "var(--shadow-md)",
              transition: "box-shadow 0.2s, transform 0.2s",
              cursor: "pointer",
            }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-lg)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-md)"; (e.currentTarget as HTMLElement).style.transform = "none"; }}
            >
              {featured.coverImage && (
                <img src={featured.coverImage} alt={featured.title}
                  style={{ width: "100%", height: "340px", objectFit: "cover", display: "block" }} />
              )}
              <div style={{ padding: "2rem" }}>
                <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "1rem" }}>
                  {featured.tags.map((tag) => (
                    <span key={tag} className="badge badge-tag">{tag}</span>
                  ))}
                </div>
                <h2 style={{ fontSize: "clamp(1.4rem, 3vw, 2rem)", fontWeight: 700, marginBottom: "0.75rem", lineHeight: 1.2 }}>
                  {featured.title}
                </h2>
                <p style={{ color: "var(--ink-muted)", fontSize: "1rem", lineHeight: 1.7, marginBottom: "1.25rem" }}>
                  {featured.excerpt}
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem", fontSize: "0.8rem", fontFamily: "'Inter', sans-serif", color: "var(--ink-faint)" }}>
                  <span style={{ fontWeight: 600, color: "var(--ink-muted)" }}>By {(featured.author as any).name}</span>
                  <span>·</span>
                  <span>{format(new Date(featured.createdAt), "MMMM d, yyyy")}</span>
                  <span>·</span>
                  <span>{featured.likes.length} likes</span>
                </div>
              </div>
            </article>
          </Link>
        </div>
      )}

      {/* Rest of posts grid */}
      {rest.length > 0 && (
        <>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}>
            <p className="section-eyebrow">Latest Articles</p>
            <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.5rem" }}>
            {rest.map((post) => (
              <Link key={post._id.toString()} href={`/posts/${post.slug}`}>
                <article style={{
                  background: "#fff",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius-lg)",
                  overflow: "hidden",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  boxShadow: "var(--shadow-sm)",
                  transition: "box-shadow 0.2s, transform 0.2s",
                  cursor: "pointer",
                }}>
                  {post.coverImage ? (
                    <img src={post.coverImage} alt={post.title}
                      style={{ width: "100%", height: "180px", objectFit: "cover", display: "block" }} />
                  ) : (
                    <div style={{ height: "6px", background: "linear-gradient(90deg, var(--accent), var(--gold))" }} />
                  )}
                  <div style={{ padding: "1.25rem", flex: 1, display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                    <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                      {post.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="badge badge-tag">{tag}</span>
                      ))}
                    </div>
                    <h2 style={{ fontSize: "1.1rem", fontWeight: 700, lineHeight: 1.3, color: "var(--ink)" }}>
                      {post.title}
                    </h2>
                    <p style={{ color: "var(--ink-muted)", fontSize: "0.875rem", lineHeight: 1.6, flex: 1 }}>
                      {post.excerpt.length > 120 ? post.excerpt.slice(0, 120) + "…" : post.excerpt}
                    </p>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", fontFamily: "'Inter', sans-serif", color: "var(--ink-faint)", paddingTop: "0.5rem", borderTop: "1px solid var(--border)" }}>
                      <span>{(post.author as any).name}</span>
                      <span>{format(new Date(post.createdAt), "MMM d, yyyy")}</span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
