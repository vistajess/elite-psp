import { Template } from "@/lib/types";
import type { TemplateComponents } from "./types";

import { EditorialHome }       from "./editorial/HomeTemplate";
import { EditorialPageHeader } from "./editorial/PageHeader";
import { EditorialServices }   from "./editorial/ServicesBlock";

import { MinimalHome }         from "./minimal/HomeTemplate";
import { MinimalPageHeader }   from "./minimal/PageHeader";
import { MinimalServices }     from "./minimal/ServicesBlock";

import { CinematicHome }       from "./cinematic/HomeTemplate";
import { CinematicPageHeader } from "./cinematic/PageHeader";
import { CinematicServices }   from "./cinematic/ServicesBlock";

import { BoudoirHome }         from "./boudoir/HomeTemplate";
import { BoudoirPageHeader }   from "./boudoir/PageHeader";
import { BoudoirServices }     from "./boudoir/ServicesBlock";

import { CoutureHome }         from "./couture/HomeTemplate";
import { CouturePageHeader }   from "./couture/PageHeader";
import { CoutureServices }     from "./couture/ServicesBlock";

import { NoirHome }            from "./noir/HomeTemplate";
import { NoirPageHeader }      from "./noir/PageHeader";
import { NoirServices }        from "./noir/ServicesBlock";

export const TEMPLATES: Record<Template, TemplateComponents> = {
  [Template.editorial]: {
    Home:          EditorialHome,
    PageHeader:    EditorialPageHeader,
    ServicesBlock: EditorialServices,
  },
  [Template.minimal]: {
    Home:          MinimalHome,
    PageHeader:    MinimalPageHeader,
    ServicesBlock: MinimalServices,
  },
  [Template.cinematic]: {
    Home:          CinematicHome,
    PageHeader:    CinematicPageHeader,
    ServicesBlock: CinematicServices,
  },
  [Template.boudoir]: {
    Home:          BoudoirHome,
    PageHeader:    BoudoirPageHeader,
    ServicesBlock: BoudoirServices,
  },
  [Template.couture]: {
    Home:          CoutureHome,
    PageHeader:    CouturePageHeader,
    ServicesBlock: CoutureServices,
  },
  [Template.noir]: {
    Home:          NoirHome,
    PageHeader:    NoirPageHeader,
    ServicesBlock: NoirServices,
  },
};
