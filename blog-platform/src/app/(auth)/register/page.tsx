"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const fd = new FormData(e.currentTarget);
    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: fd.get("name"),
        email: fd.get("email"),
        password: fd.get("password"),
        role: fd.get("role"),
      }),
    });
    setLoading(false);
    if (!res.ok) {
      const data = await res.json();
      return setError(data.error || "Registration failed. Please try again.");
    }
    router.push("/login");
  }

  return (
    <div className="fade-up" style={{ maxWidth: "420px", margin: "4rem auto" }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "2rem" }}>
        <Link href="/" style={{ display: "inline-block", marginBottom: "1.5rem" }}>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", fontWeight: 700, color: "var(--ink)" }}>
            The Inkwell
          </div>
        </Link>
        <h1 style={{ fontSize: "1.75rem", fontWeight: 700, marginBottom: "0.4rem" }}>Join The Inkwell</h1>
        <p style={{ color: "var(--ink-muted)", fontSize: "0.9rem", fontStyle: "italic" }}>
          Create your account and start reading or writing
        </p>
      </div>

      <div style={{
        background: "#fff",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-lg)",
        padding: "2.25rem",
        boxShadow: "var(--shadow-md)",
      }}>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          <div>
            <label className="label">Full Name</label>
            <input name="name" placeholder="Jane Austen" className="input" required />
          </div>
          <div>
            <label className="label">Email Address</label>
            <input name="email" type="email" placeholder="you@example.com" className="input" required />
          </div>
          <div>
            <label className="label">Password</label>
            <input name="password" type="password" placeholder="Minimum 6 characters" className="input" minLength={6} required />
          </div>
          <div>
            <label className="label">I want to</label>
            <select name="role" className="input">
              <option value="reader">Read articles</option>
              <option value="author">Write & publish articles</option>
            </select>
          </div>

          {error && (
            <div style={{
              background: "var(--red-light)",
              border: "1px solid #f0c0c0",
              borderRadius: "var(--radius)",
              padding: "0.65rem 0.875rem",
              fontSize: "0.85rem",
              color: "var(--red)",
              fontFamily: "'Inter', sans-serif",
            }}>
              {error}
            </div>
          )}

          <button type="submit" className="btn btn-primary" disabled={loading}
            style={{ width: "100%", justifyContent: "center", padding: "0.75rem" }}>
            {loading ? "Creating account…" : "Create Account"}
          </button>
        </form>

        <div style={{ marginTop: "1.5rem", paddingTop: "1.5rem", borderTop: "1px solid var(--border)", textAlign: "center" }}>
          <p style={{ fontSize: "0.875rem", fontFamily: "'Inter', sans-serif", color: "var(--ink-muted)" }}>
            Already have an account?{" "}
            <Link href="/login" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
