"use client";
import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { format } from "date-fns";

interface Comment {
  _id: string;
  content: string;
  author: { name: string };
  createdAt: string;
}

export default function CommentSection({ postId }: { postId: string }) {
  const { data: session } = useSession();
  const router = useRouter();
  const [comments, setComments] = useState<Comment[]>([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch(`/api/posts/${postId}/comments`)
      .then((r) => r.json())
      .then(setComments);
  }, [postId]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!session) return router.push("/login");
    if (!text.trim()) return;
    setLoading(true);
    const res = await fetch(`/api/posts/${postId}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: text }),
    });
    if (res.ok) {
      const comment = await res.json();
      setComments((prev) => [comment, ...prev]);
      setText("");
    }
    setLoading(false);
  }

  return (
    <div>
      <h2 style={{ fontSize: "1.375rem", fontWeight: 700, marginBottom: "1.5rem" }}>
        {comments.length} {comments.length === 1 ? "Comment" : "Comments"}
      </h2>

      {/* Comment form */}
      <div style={{
        background: "var(--parchment)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-lg)",
        padding: "1.25rem",
        marginBottom: "2rem",
      }}>
        {session ? (
          <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.25rem" }}>
              <div style={{
                width: "32px", height: "32px", borderRadius: "50%",
                background: "var(--accent)", color: "#fff",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.875rem",
                flexShrink: 0,
              }}>
                {session.user?.name?.[0]?.toUpperCase()}
              </div>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.875rem", fontWeight: 600, color: "var(--ink-soft)" }}>
                {session.user?.name}
              </span>
            </div>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Share your thoughts on this article…"
              className="input"
              rows={3}
              style={{ resize: "vertical" }}
            />
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <button type="submit" className="btn btn-primary" disabled={loading || !text.trim()}>
                {loading ? "Posting…" : "Post Comment"}
              </button>
            </div>
          </form>
        ) : (
          <div style={{ textAlign: "center", padding: "0.75rem" }}>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", color: "var(--ink-muted)", fontStyle: "italic" }}>
              <a href="/login" style={{ color: "var(--accent)", fontWeight: 600 }}>Sign in</a> to join the discussion
            </p>
          </div>
        )}
      </div>

      {/* Comments list */}
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {comments.map((c, i) => (
          <div key={c._id} style={{
            background: "#fff",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-lg)",
            padding: "1.25rem",
            boxShadow: "var(--shadow-sm)",
            animation: `fadeUp 0.3s ease ${i * 0.05}s both`,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem" }}>
              <div style={{
                width: "34px", height: "34px", borderRadius: "50%",
                background: "var(--parchment)", border: "1px solid var(--border-dark)",
                color: "var(--ink-soft)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.875rem",
                flexShrink: 0,
              }}>
                {c.author.name[0].toUpperCase()}
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: "0.875rem", fontFamily: "'Inter', sans-serif", color: "var(--ink)" }}>
                  {c.author.name}
                </div>
                <div style={{ fontSize: "0.72rem", color: "var(--ink-faint)", fontFamily: "'Inter', sans-serif" }}>
                  {format(new Date(c.createdAt), "MMMM d, yyyy 'at' h:mm a")}
                </div>
              </div>
            </div>
            <p style={{ fontSize: "0.9375rem", color: "var(--ink-soft)", lineHeight: 1.7 }}>{c.content}</p>
          </div>
        ))}
      </div>

      {comments.length === 0 && (
        <div style={{ textAlign: "center", padding: "2.5rem", color: "var(--ink-faint)", fontStyle: "italic", fontFamily: "'Source Serif 4', serif" }}>
          Be the first to share your thoughts.
        </div>
      )}
    </div>
  );
}
