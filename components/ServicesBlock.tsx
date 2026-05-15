import type { ModelConfig } from "@/lib/types";
import { TEMPLATES } from "@/components/templates/registry";

export function ServicesBlock({ model }: { model: ModelConfig }) {
  const Block = TEMPLATES[model.template].ServicesBlock;
  return <Block model={model} />;
}
