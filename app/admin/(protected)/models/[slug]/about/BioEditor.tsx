"use client";

import { useActionState, useRef } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import { StarterKit } from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import { saveBio } from "@/app/admin/actions";
import { AdminSaveRow } from "../AdminField";

const toolbarBtnClass =
  "px-2 py-1 text-xs text-white/50 hover:text-white border border-transparent hover:border-white/20 transition-colors";

const activeClass = "text-accent border-accent/40";

export function BioEditor({
  slug,
  bioJson,
}: {
  slug: string;
  bioJson: unknown;
}) {
  const [state, action, pending] = useActionState(saveBio, null);
  const hiddenRef = useRef<HTMLInputElement>(null);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Link.configure({ openOnClick: false, autolink: true }),
    ],
    content: (bioJson as object) ?? { type: "doc", content: [] },
    editorProps: {
      attributes: {
        class:
          "min-h-[280px] prose prose-invert prose-sm max-w-none p-4 outline-none focus:outline-none",
      },
    },
  });

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    if (editor && hiddenRef.current) {
      hiddenRef.current.value = JSON.stringify(editor.getJSON());
    }
  }

  if (!editor) return null;

  return (
    <div className="max-w-2xl">
      <form action={action} onSubmit={handleSubmit} className="space-y-4">
        <input type="hidden" name="slug" value={slug} />
        <input type="hidden" name="bioJson" ref={hiddenRef} />

        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-0.5 border border-white/10 px-2 py-1.5">
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleBold().run()}
            className={`${toolbarBtnClass} font-bold ${editor.isActive("bold") ? activeClass : ""}`}
          >
            B
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleItalic().run()}
            className={`${toolbarBtnClass} italic ${editor.isActive("italic") ? activeClass : ""}`}
          >
            I
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
            className={`${toolbarBtnClass} ${editor.isActive("heading", { level: 2 }) ? activeClass : ""}`}
          >
            H2
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
            className={`${toolbarBtnClass} ${editor.isActive("heading", { level: 3 }) ? activeClass : ""}`}
          >
            H3
          </button>
          <span className="mx-1 text-white/10">|</span>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            className={`${toolbarBtnClass} ${editor.isActive("bulletList") ? activeClass : ""}`}
          >
            ≡
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
            className={`${toolbarBtnClass} ${editor.isActive("orderedList") ? activeClass : ""}`}
          >
            1.
          </button>
          <span className="mx-1 text-white/10">|</span>
          <button
            type="button"
            onClick={() => {
              const url = window.prompt("URL");
              if (url) editor.chain().focus().setLink({ href: url }).run();
            }}
            className={`${toolbarBtnClass} ${editor.isActive("link") ? activeClass : ""}`}
          >
            Link
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().unsetLink().run()}
            disabled={!editor.isActive("link")}
            className={`${toolbarBtnClass} disabled:opacity-30`}
          >
            Unlink
          </button>
        </div>

        {/* Editor area */}
        <div className="border border-white/10 bg-white/5 focus-within:border-accent/60 transition-colors">
          <EditorContent editor={editor} />
        </div>

        <AdminSaveRow pending={pending} state={state} />
      </form>
    </div>
  );
}
