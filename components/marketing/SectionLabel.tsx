export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="font-sans uppercase"
      style={{ fontSize: "9px", letterSpacing: "0.55em", color: "var(--color-accent)" }}
    >
      {children}
    </p>
  );
}
