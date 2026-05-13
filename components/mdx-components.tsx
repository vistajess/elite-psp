export function getMDXComponents() {
  return {
    h2: ({ children }: { children?: React.ReactNode }) => (
      <h2 className="font-display text-2xl text-fg mt-8 mb-3 font-normal tracking-wide">
        {children}
      </h2>
    ),
    h3: ({ children }: { children?: React.ReactNode }) => (
      <h3 className="font-display text-xl text-fg mt-6 mb-2 font-normal">
        {children}
      </h3>
    ),
    p: ({ children }: { children?: React.ReactNode }) => (
      <p className="text-fg/80 leading-relaxed mb-5">{children}</p>
    ),
    strong: ({ children }: { children?: React.ReactNode }) => (
      <strong className="text-fg font-medium">{children}</strong>
    ),
    em: ({ children }: { children?: React.ReactNode }) => (
      <em className="italic">{children}</em>
    ),
    ul: ({ children }: { children?: React.ReactNode }) => (
      <ul className="list-none space-y-2 mb-5">{children}</ul>
    ),
    li: ({ children }: { children?: React.ReactNode }) => (
      <li className="text-fg/80 leading-relaxed flex gap-2">
        <span style={{ color: "var(--color-accent)" }}>—</span>
        <span>{children}</span>
      </li>
    ),
    hr: () => <hr className="accent-rule my-8" />,
  };
}
