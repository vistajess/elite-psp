export function BioRenderer({ html }: { html: string }) {
  if (!html) return null;
  return (
    <div
      className="prose-dark"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
