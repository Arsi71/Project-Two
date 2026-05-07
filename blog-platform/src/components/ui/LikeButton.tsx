"use client";
import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

interface Props {
  postId: string;
  initialLikes: number;
  initialLiked: boolean;
}

export default function LikeButton({ postId, initialLikes, initialLiked }: Props) {
  const { data: session } = useSession();
  const router = useRouter();
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(initialLiked);
  const [loading, setLoading] = useState(false);

  async function toggle() {
    if (!session) return router.push("/login");
    setLoading(true);
    const res = await fetch(`/api/posts/${postId}/like`, { method: "POST" });
    if (res.ok) {
      const data = await res.json();
      setLikes(data.likes);
      setLiked(data.liked);
    }
    setLoading(false);
  }

  return (
    <button
      onClick={toggle}
      disabled={loading}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.6rem",
        padding: "0.65rem 1.5rem",
        borderRadius: "var(--radius)",
        border: liked ? "1px solid #e8a0a0" : "1px solid var(--border-dark)",
        background: liked ? "#fff5f5" : "#fff",
        color: liked ? "var(--red)" : "var(--ink-muted)",
        fontFamily: "'Inter', sans-serif",
        fontSize: "0.875rem",
        fontWeight: 500,
        cursor: loading ? "wait" : "pointer",
        transition: "all 0.18s ease",
        boxShadow: "var(--shadow-sm)",
      }}
    >
      <span style={{ fontSize: "1.1rem", transition: "transform 0.2s", transform: liked ? "scale(1.2)" : "scale(1)" }}>
        {liked ? "♥" : "♡"}
      </span>
      <span>{likes} {likes === 1 ? "Like" : "Likes"}</span>
    </button>
  );
}
