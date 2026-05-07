"use client";
import { useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import { useRouter } from "next/navigation";
import EditorToolbar from "./EditorToolbar";

interface PostData {
  _id?: string;
  title?: string;
  excerpt?: string;
  content?: string;
  coverImage?: string;
  tags?: string[];
  status?: string;
}

export default function PostEditor({ post }: { post?: PostData }) {
  const router = useRouter();
  const [title, setTitle] = useState(post?.title || "");
  const [excerpt, setExcerpt] = useState(post?.excerpt || "");
  const [coverImage, setCoverImage] = useState(post?.coverImage || "");
  const [tags, setTags] = useState(post?.tags?.join(", ") || "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const editor = useEditor({
    extensions: [
      StarterKit,
      Image,
      Link.configure({ openOnClick: false }),
      Placeholder.configure({ placeholder: "Begin writing your article here…" }),
    ],
    content: post?.content || "",
    immediatelyRender: false,
  });

  async function uploadCover(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    if (res.ok) {
      const { url } = await res.json();
      setCoverImage(url);
    }
  }

  async function save(status: "draft" | "published") {
    if (!title.trim() || !excerpt.trim()) return setError("Title and excerpt are required.");
    const content = editor?.getHTML() || "";
    if (!content || content === "<p></p>") return setError("Article content cannot be empty.");

    setSaving(true);
    setError("");

    const payload = {
      title,
      excerpt,
      content,
      coverImage,
      tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
      status,
    };

    const res = post?._id
      ? await fetch(`/api/posts/${post._id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) })
      : await fetch("/api/posts", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });

    setSaving(false);
    if (!res.ok) {
      const data = await res.json();
      return setError(data.error || "Failed to save. Please try again.");
    }
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <div className="fade-up" style={{ display: "flex", flexDirection: "column", gap: "0" }}>
      {/* Top bar */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "2rem",
        paddingBottom: "1.5rem",
        borderBottom: "1px solid var(--border)",
      }}>
        <div>
          <p className="section-eyebrow" style={{ marginBottom: "0.25rem" }}>
            {post ? "Editing Article" : "New Article"}
          </p>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 700 }}>
            {post ? "Edit Your Story" : "Write Your Story"}
          </h1>
        </div>
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <button onClick={() => save("draft")} disabled={saving} className="btn btn-secondary">
            Save Draft
          </button>
          <button onClick={() => save("published")} disabled={saving} className="btn btn-primary">
            {saving ? "Saving…" : post?.status === "published" ? "Update" : "Publish"}
          </button>
        </div>
      </div>

      {error && (
        <div style={{
          background: "var(--red-light)",
          border: "1px solid #f0c0c0",
          borderRadius: "var(--radius)",
          padding: "0.75rem 1rem",
          fontSize: "0.875rem",
          color: "var(--red)",
          fontFamily: "'Inter', sans-serif",
          marginBottom: "1.5rem",
        }}>
          {error}
        </div>
      )}

      {/* Two-column layout: main + sidebar */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: "2rem", alignItems: "start" }}>
        {/* Main: title + editor */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Article title…"
            style={{
              width: "100%",
              border: "none",
              borderBottom: "2px solid var(--border)",
              borderRadius: 0,
              padding: "0.5rem 0",
              fontSize: "1.75rem",
              fontFamily: "'Playfair Display', Georgia, serif",
              fontWeight: 700,
              color: "var(--ink)",
              background: "transparent",
              outline: "none",
              transition: "border-color 0.15s",
            }}
            onFocus={(e) => (e.target.style.borderBottomColor = "var(--accent)")}
            onBlur={(e) => (e.target.style.borderBottomColor = "var(--border)")}
          />

          <div>
            <EditorToolbar editor={editor} />
            <EditorContent editor={editor} />
          </div>
        </div>

        {/* Sidebar: meta fields */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem", position: "sticky", top: "1rem" }}>
          <div style={{
            background: "#fff",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-lg)",
            padding: "1.25rem",
            boxShadow: "var(--shadow-sm)",
          }}>
            <h3 style={{ fontSize: "0.875rem", fontFamily: "'Inter', sans-serif", fontWeight: 600, marginBottom: "1rem", color: "var(--ink-muted)", letterSpacing: "0.05em", textTransform: "uppercase" }}>
              Article Details
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div>
                <label className="label">Excerpt</label>
                <textarea
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  placeholder="A short description of your article…"
                  className="input"
                  rows={3}
                />
              </div>

              <div>
                <label className="label">Tags</label>
                <input
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  placeholder="tech, culture, design"
                  className="input"
                />
                <p style={{ fontSize: "0.7rem", color: "var(--ink-faint)", fontFamily: "'Inter', sans-serif", marginTop: "0.3rem" }}>
                  Comma-separated
                </p>
              </div>

              <div>
                <label className="label">Cover Image</label>
                <input type="file" accept="image/*" onChange={uploadCover} className="input" style={{ fontSize: "0.8rem" }} />
                {coverImage && (
                  <div style={{ marginTop: "0.75rem", position: "relative" }}>
                    <img src={coverImage} alt="Cover preview"
                      style={{ width: "100%", height: "120px", objectFit: "cover", borderRadius: "var(--radius)", border: "1px solid var(--border)" }} />
                    <button
                      type="button"
                      onClick={() => setCoverImage("")}
                      style={{
                        position: "absolute", top: "4px", right: "4px",
                        background: "rgba(0,0,0,0.6)", color: "#fff",
                        border: "none", borderRadius: "50%",
                        width: "22px", height: "22px",
                        cursor: "pointer", fontSize: "0.7rem",
                        display: "flex", alignItems: "center", justifyContent: "center",
                      }}
                    >✕</button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Status indicator */}
          {post && (
            <div style={{
              background: "var(--parchment)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-lg)",
              padding: "1rem 1.25rem",
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
            }}>
              <span className={`badge badge-${post.status}`}>{post.status}</span>
              <span style={{ fontSize: "0.8rem", fontFamily: "'Inter', sans-serif", color: "var(--ink-muted)" }}>
                Current status
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
