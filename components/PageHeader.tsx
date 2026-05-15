import { getModel, getModelSlug } from "@/lib/model";
import { TEMPLATES } from "@/components/templates/registry";
import type { PageHeaderProps } from "@/components/templates/types";

export async function PageHeader(props: PageHeaderProps) {
  const slug = await getModelSlug();
  if (!slug) return null;
  const model = await getModel(slug);
  const Header = TEMPLATES[model.template].PageHeader;
  return <Header {...props} />;
}
