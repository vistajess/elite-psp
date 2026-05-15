import { generateHTML } from "@tiptap/html";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import sanitizeHtml from "sanitize-html";
import type { JSONContent } from "@tiptap/react";

const EXTENSIONS = [StarterKit, Link.configure({ openOnClick: false })];

const ALLOWED_TAGS = [
  "p", "br", "strong", "em", "u", "s", "h1", "h2", "h3", "h4",
  "ul", "ol", "li", "blockquote", "hr", "a",
];

export function renderBioHtml(json: unknown): string {
  if (!json) return "";
  try {
    const raw = generateHTML(json as JSONContent, EXTENSIONS);
    return sanitizeHtml(raw, {
      allowedTags: ALLOWED_TAGS,
      allowedAttributes: { a: ["href", "target", "rel"] },
      allowedSchemes: ["https", "mailto"],
      transformTags: {
        a: (tagName, attribs) => ({
          tagName,
          attribs: {
            ...attribs,
            target: "_blank",
            rel: "noopener noreferrer",
          },
        }),
      },
    });
  } catch {
    return "";
  }
}
