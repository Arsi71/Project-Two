"use client";
import { Editor } from "@tiptap/react";

function Divider() {
  return <div style={{ width: "1px", background: "var(--border-dark)", margin: "0 0.25rem", alignSelf: "stretch" }} />;
}

export default function EditorToolbar({ editor }: { editor: Editor | null }) {
  if (!editor) return null;

  async function uploadImage() {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      if (res.ok) {
        const { url } = await res.json();
        editor?.chain().focus().setImage({ src: url }).run();
      }
    };
    input.click();
  }

  const Btn = ({ onClick, label, active }: { onClick: () => void; label: string; active?: boolean }) => (
    <button
      type="button"
      onClick={onClick}
      title={label}
      style={{
        padding: "0.3rem 0.55rem",
        borderRadius: "var(--radius)",
        border: active ? "1px solid var(--border-dark)" : "1px solid transparent",
        background: active ? "var(--parchment)" : "transparent",
        color: active ? "var(--accent)" : "var(--ink-soft)",
        cursor: "pointer",
        fontSize: "0.8125rem",
        fontFamily: "'Inter', sans-serif",
        fontWeight: active ? 700 : 500,
        transition: "all 0.12s",
        lineHeight: 1,
      }}
      onMouseEnter={(e) => { if (!active) (e.currentTarget as HTMLElement).style.background = "var(--parchment)"; }}
      onMouseLeave={(e) => { if (!active) (e.currentTarget as HTMLElement).style.background = "transparent"; }}
    >
      {label}
    </button>
  );

  return (
    <div style={{
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      gap: "0.2rem",
      padding: "0.5rem 0.75rem",
      border: "1px solid var(--border-dark)",
      borderBottom: "none",
      borderRadius: "var(--radius-lg) var(--radius-lg) 0 0",
      background: "var(--parchment)",
    }}>
      <Btn onClick={() => editor.chain().focus().toggleBold().run()} label="B" active={editor.isActive("bold")} />
      <Btn onClick={() => editor.chain().focus().toggleItalic().run()} label="I" active={editor.isActive("italic")} />
      <Btn onClick={() => editor.chain().focus().toggleStrike().run()} label="S̶" active={editor.isActive("strike")} />
      <Btn onClick={() => editor.chain().focus().toggleCode().run()} label="<>" active={editor.isActive("code")} />
      <Divider />
      <Btn onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()} label="H1" active={editor.isActive("heading", { level: 1 })} />
      <Btn onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} label="H2" active={editor.isActive("heading", { level: 2 })} />
      <Btn onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} label="H3" active={editor.isActive("heading", { level: 3 })} />
      <Divider />
      <Btn onClick={() => editor.chain().focus().toggleBulletList().run()} label="• List" active={editor.isActive("bulletList")} />
      <Btn onClick={() => editor.chain().focus().toggleOrderedList().run()} label="1. List" active={editor.isActive("orderedList")} />
      <Btn onClick={() => editor.chain().focus().toggleBlockquote().run()} label="❝ Quote" active={editor.isActive("blockquote")} />
      <Btn onClick={() => editor.chain().focus().toggleCodeBlock().run()} label="{ Code }" active={editor.isActive("codeBlock")} />
      <Divider />
      <Btn onClick={uploadImage} label="🖼 Image" />
      <Divider />
      <Btn onClick={() => editor.chain().focus().undo().run()} label="↩ Undo" />
      <Btn onClick={() => editor.chain().focus().redo().run()} label="↪ Redo" />
    </div>
  );
}
