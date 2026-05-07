"use client";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useState } from "react";

export default function Navbar() {
  const { data: session } = useSession();
  const isAuthor = (session?.user as any)?.role === "author";
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header style={{ background: "#fff", borderBottom: "1px solid var(--border)" }}>
      {/* Top bar */}
      <div style={{
        background: "var(--ink)",
        color: "var(--ink-faint)",
        textAlign: "center",
        padding: "0.4rem 1rem",
        fontSize: "0.7rem",
        fontFamily: "'Inter', sans-serif",
        letterSpacing: "0.1em",
        textTransform: "uppercase",
      }}>
        Est. 2024 &nbsp;·&nbsp; A Journal of Ideas &nbsp;·&nbsp; Est. 2024
      </div>

      {/* Main nav */}
      <div style={{
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "0 2rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: "72px",
      }}>
        {/* Left links */}
        <nav style={{ display: "flex", gap: "1.75rem", alignItems: "center" }}>
          <Link href="/search" style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "0.78rem",
            fontWeight: 500,
            letterSpacing: "0.07em",
            textTransform: "uppercase",
            color: "var(--ink-muted)",
            transition: "color 0.15s",
          }}>Search</Link>
          {isAuthor && (
            <Link href="/dashboard" style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.78rem",
              fontWeight: 500,
              letterSpacing: "0.07em",
              textTransform: "uppercase",
              color: "var(--ink-muted)",
              transition: "color 0.15s",
            }}>Dashboard</Link>
          )}
        </nav>

        {/* Logo */}
        <Link href="/" style={{ textAlign: "center", lineHeight: 1 }}>
          <div style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "1.75rem",
            fontWeight: 700,
            color: "var(--ink)",
            letterSpacing: "-0.01em",
          }}>The Inkwell</div>
          <div style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "0.6rem",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "var(--ink-faint)",
            marginTop: "2px",
          }}>A Modern Blog Platform</div>
        </Link>

        {/* Right actions */}
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          {session ? (
            <>
              {isAuthor && (
                <Link href="/editor" className="btn btn-primary">
                  + Write
                </Link>
              )}
              <div style={{ position: "relative" }}>
                <button
                  onClick={() => setMenuOpen(!menuOpen)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    background: "var(--parchment)",
                    border: "1px solid var(--border-dark)",
                    borderRadius: "var(--radius)",
                    padding: "0.4rem 0.75rem",
                    cursor: "pointer",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.8rem",
                    color: "var(--ink-soft)",
                  }}
                >
                  <span style={{
                    width: "26px", height: "26px",
                    borderRadius: "50%",
                    background: "var(--accent)",
                    color: "#fff",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "0.75rem", fontWeight: 600,
                  }}>
                    {session.user?.name?.[0]?.toUpperCase()}
                  </span>
                  {session.user?.name?.split(" ")[0]}
                  <span style={{ fontSize: "0.6rem", color: "var(--ink-faint)" }}>▼</span>
                </button>
                {menuOpen && (
                  <div style={{
                    position: "absolute", right: 0, top: "calc(100% + 6px)",
                    background: "#fff", border: "1px solid var(--border)",
                    borderRadius: "var(--radius-lg)", boxShadow: "var(--shadow-md)",
                    minWidth: "160px", zIndex: 50, overflow: "hidden",
                  }}>
                    <div style={{ padding: "0.75rem 1rem", borderBottom: "1px solid var(--border)" }}>
                      <div style={{ fontSize: "0.75rem", fontFamily: "'Inter', sans-serif", color: "var(--ink-faint)" }}>Signed in as</div>
                      <div style={{ fontSize: "0.875rem", fontWeight: 600, fontFamily: "'Inter', sans-serif", color: "var(--ink)", marginTop: "2px" }}>{session.user?.name}</div>
                    </div>
                    <button
                      onClick={() => { setMenuOpen(false); signOut({ callbackUrl: "/" }); }}
                      style={{
                        width: "100%", textAlign: "left",
                        padding: "0.65rem 1rem",
                        background: "none", border: "none",
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "0.8rem", color: "var(--red)",
                        cursor: "pointer",
                      }}
                    >Sign Out</button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link href="/login" style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.78rem",
                fontWeight: 500,
                letterSpacing: "0.07em",
                textTransform: "uppercase",
                color: "var(--ink-muted)",
              }}>Sign In</Link>
              <Link href="/register" className="btn btn-primary">Register</Link>
            </>
          )}
        </div>
      </div>

      {/* Decorative rule */}
      <div style={{ height: "3px", background: "linear-gradient(90deg, var(--accent) 0%, var(--gold) 50%, var(--accent) 100%)" }} />
    </header>
  );
}
