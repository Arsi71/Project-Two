import type { Metadata } from "next";
import { SessionProvider } from "next-auth/react";
import { auth } from "@/lib/auth";
import Navbar from "@/components/ui/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Inkwell — A Modern Blog Platform",
  description: "Thoughtful writing on technology, culture, and the ideas that shape our world.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Source+Serif+4:ital,opsz,wght@0,8..60,300;0,8..60,400;0,8..60,600;1,8..60,300;1,8..60,400&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SessionProvider session={session}>
          <Navbar />
          <main style={{ maxWidth: "1100px", margin: "0 auto", padding: "2.5rem 2rem 5rem" }}>
            {children}
          </main>
          <footer style={{
            borderTop: "1px solid var(--border)",
            background: "#fff",
            padding: "2rem",
            textAlign: "center",
          }}>
            <div style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "1.125rem",
              fontWeight: 700,
              color: "var(--ink)",
              marginBottom: "0.4rem",
            }}>
              The Inkwell
            </div>
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.75rem",
              color: "var(--ink-faint)",
              letterSpacing: "0.05em",
            }}>
              © {new Date().getFullYear()} The Inkwell. All rights reserved.
            </p>
          </footer>
        </SessionProvider>
      </body>
    </html>
  );
}
