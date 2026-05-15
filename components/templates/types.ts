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

export interface AboutBlockProps {
  model: ModelConfig;
  bioHtml: string;
}

export interface TemplateComponents {
  Home:              ComponentType<HomeProps>;
  PageHeader:        ComponentType<PageHeaderProps>;
  ServicesBlock:     ComponentType<{ model: ModelConfig }>;
  ServicesPageBlock: ComponentType<{ model: ModelConfig }>;
  AboutBlock:        ComponentType<AboutBlockProps>;
  GalleryBlock:      ComponentType<{ model: ModelConfig }>;
  BookPageBlock:     ComponentType<{ model: ModelConfig }>;
}
