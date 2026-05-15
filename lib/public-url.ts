const TEMPLATE =
  process.env.PUBLIC_HOST_TEMPLATE ?? "https://{slug}.elite-psp.com";

export function publicUrlFor(slug: string): string {
  return TEMPLATE.replace("{slug}", slug);
}

export function pageUrls(slug: string): Record<string, string> {
  const base = publicUrlFor(slug);
  return {
    home:     base,
    about:    `${base}/about`,
    services: `${base}/services`,
    gallery:  `${base}/gallery`,
    book:     `${base}/contact`,
  };
}
