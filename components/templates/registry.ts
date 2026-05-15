import { Template } from "@/lib/types";
import type { TemplateComponents } from "./types";

import { EditorialHome }           from "./editorial/HomeTemplate";
import { EditorialPageHeader }     from "./editorial/PageHeader";
import { EditorialServices }       from "./editorial/ServicesBlock";
import { EditorialServicesPage }   from "./editorial/ServicesPage";
import { EditorialAbout }          from "./editorial/AboutBlock";
import { EditorialGalleryBlock }   from "./editorial/GalleryBlock";
import { EditorialBookPage }       from "./editorial/BookPage";

import { MinimalHome }             from "./minimal/HomeTemplate";
import { MinimalPageHeader }       from "./minimal/PageHeader";
import { MinimalServices }         from "./minimal/ServicesBlock";
import { MinimalServicesPage }     from "./minimal/ServicesPage";
import { MinimalAbout }            from "./minimal/AboutBlock";
import { MinimalGalleryBlock }     from "./minimal/GalleryBlock";
import { MinimalBookPage }         from "./minimal/BookPage";

import { CinematicHome }           from "./cinematic/HomeTemplate";
import { CinematicPageHeader }     from "./cinematic/PageHeader";
import { CinematicServices }       from "./cinematic/ServicesBlock";
import { CinematicServicesPage }   from "./cinematic/ServicesPage";
import { CinematicAbout }          from "./cinematic/AboutBlock";
import { CinematicGalleryBlock }   from "./cinematic/GalleryBlock";
import { CinematicBookPage }       from "./cinematic/BookPage";

import { BoudoirHome }             from "./boudoir/HomeTemplate";
import { BoudoirPageHeader }       from "./boudoir/PageHeader";
import { BoudoirServices }         from "./boudoir/ServicesBlock";
import { BoudoirServicesPage }     from "./boudoir/ServicesPage";
import { BoudoirAbout }            from "./boudoir/AboutBlock";
import { BoudoirGalleryBlock }     from "./boudoir/GalleryBlock";
import { BoudoirBookPage }         from "./boudoir/BookPage";

import { CoutureHome }             from "./couture/HomeTemplate";
import { CouturePageHeader }       from "./couture/PageHeader";
import { CoutureServices }         from "./couture/ServicesBlock";
import { CoutureServicesPage }     from "./couture/ServicesPage";
import { CoutureAbout }            from "./couture/AboutBlock";
import { CoutureGalleryBlock }     from "./couture/GalleryBlock";
import { CoutureBookPage }         from "./couture/BookPage";

import { NoirHome }                from "./noir/HomeTemplate";
import { NoirPageHeader }          from "./noir/PageHeader";
import { NoirServices }            from "./noir/ServicesBlock";
import { NoirServicesPage }        from "./noir/ServicesPage";
import { NoirAbout }               from "./noir/AboutBlock";
import { NoirGalleryBlock }        from "./noir/GalleryBlock";
import { NoirBookPage }            from "./noir/BookPage";

export const TEMPLATES: Record<Template, TemplateComponents> = {
  [Template.editorial]: {
    Home:              EditorialHome,
    PageHeader:        EditorialPageHeader,
    ServicesBlock:     EditorialServices,
    ServicesPageBlock: EditorialServicesPage,
    AboutBlock:        EditorialAbout,
    GalleryBlock:      EditorialGalleryBlock,
    BookPageBlock:     EditorialBookPage,
  },
  [Template.minimal]: {
    Home:              MinimalHome,
    PageHeader:        MinimalPageHeader,
    ServicesBlock:     MinimalServices,
    ServicesPageBlock: MinimalServicesPage,
    AboutBlock:        MinimalAbout,
    GalleryBlock:      MinimalGalleryBlock,
    BookPageBlock:     MinimalBookPage,
  },
  [Template.cinematic]: {
    Home:              CinematicHome,
    PageHeader:        CinematicPageHeader,
    ServicesBlock:     CinematicServices,
    ServicesPageBlock: CinematicServicesPage,
    AboutBlock:        CinematicAbout,
    GalleryBlock:      CinematicGalleryBlock,
    BookPageBlock:     CinematicBookPage,
  },
  [Template.boudoir]: {
    Home:              BoudoirHome,
    PageHeader:        BoudoirPageHeader,
    ServicesBlock:     BoudoirServices,
    ServicesPageBlock: BoudoirServicesPage,
    AboutBlock:        BoudoirAbout,
    GalleryBlock:      BoudoirGalleryBlock,
    BookPageBlock:     BoudoirBookPage,
  },
  [Template.couture]: {
    Home:              CoutureHome,
    PageHeader:        CouturePageHeader,
    ServicesBlock:     CoutureServices,
    ServicesPageBlock: CoutureServicesPage,
    AboutBlock:        CoutureAbout,
    GalleryBlock:      CoutureGalleryBlock,
    BookPageBlock:     CoutureBookPage,
  },
  [Template.noir]: {
    Home:              NoirHome,
    PageHeader:        NoirPageHeader,
    ServicesBlock:     NoirServices,
    ServicesPageBlock: NoirServicesPage,
    AboutBlock:        NoirAbout,
    GalleryBlock:      NoirGalleryBlock,
    BookPageBlock:     NoirBookPage,
  },
};
