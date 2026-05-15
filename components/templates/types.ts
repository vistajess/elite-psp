import type { ComponentType } from "react";
import type { ModelConfig } from "@/lib/types";

export interface PageHeaderProps {
  label: string;
  title: string;
  photo?: { src: string; alt?: string } | null;
}

export interface HomeProps {
  model: ModelConfig;
  bioExcerpt: string;
}

export interface TemplateComponents {
  Home:          ComponentType<HomeProps>;
  PageHeader:    ComponentType<PageHeaderProps>;
  ServicesBlock: ComponentType<{ model: ModelConfig }>;
}
