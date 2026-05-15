import Link from "next/link";
import Image from "next/image";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { getModel } from "@/lib/model";
import { publicUrlFor, pageUrls } from "@/lib/public-url";
import { PublicLinkCard } from "@/app/admin/(protected)/models/[slug]/PublicLinkCard";

const SECTIONS = [
  { href: "identity",     label: "Identity",     desc: "Name, age, city, languages, tagline, availability" },
  { href: "about",        label: "About / Bio",  desc: "Long-form bio shown on the About page" },
  { href: "appearance",   label: "Appearance",   desc: "Theme, template, accent colour" },
  { href: "services",     label: "Services",     desc: "Rates and descriptions" },
  { href: "gallery",      label: "Gallery",      desc: "Photos — upload, reorder, delete" },
  { href: "book",         label: "Book page",    desc: "WhatsApp and Telegram contact handles" },
  { href: "faq",          label: "FAQ",          desc: "Questions and answers" },
  { href: "testimonials", label: "Testimonials", desc: "Client quotes" },
  { href: "seo",          label: "SEO",          desc: "Page title and meta description" },
];

export default async function StudioOverviewPage() {
  const user = await requireAdmin();
  if (user.role === "super_admin") redirect("/admin");
  const slug = user.modelSlug!;

  const model = await getModel(slug);
  const publicUrl = publicUrlFor(slug);
  const pages = pageUrls(slug);

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex items-start gap-6">
        {model.hero.src && (
          <div className="relative w-16 h-16 shrink-0 overflow-hidden">
            <Image src={model.hero.src} alt={model.name} fill className="object-cover object-top" />
          </div>
        )}
        <div>
          <h1 className="text-2xl font-light text-white">{model.name}</h1>
          <p className="text-sm text-white/40 mt-0.5">{model.city}</p>
          <p className="text-xs text-white/25 mt-1">{model.template} · {model.theme}</p>
        </div>
      </div>

      {/* Public link card */}
      <PublicLinkCard publicUrl={publicUrl} pages={pages} />

      {/* Edit sections grid */}
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-white/30 mb-4">Edit</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {SECTIONS.map(({ href, label, desc }) => (
            <Link
              key={href}
              href={`/studio/${href}`}
              className="p-4 border hover:border-white/20 transition-colors"
              style={{ borderColor: "rgba(255,255,255,0.08)" }}
            >
              <p className="text-sm text-white/85">{label}</p>
              <p className="text-xs text-white/30 mt-0.5">{desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
