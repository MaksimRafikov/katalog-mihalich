import { withBasePath } from "@/lib/paths";

export type ObjectType = "apartment" | "house" | "commercial";

export type CaseGalleryItem = {
  src: string;
  alt?: string;
  caption?: string;
};

export type CaseVideo = {
  src: string;
  poster?: string;
  label?: string;
};

export type RenovationCase = {
  slug: string;
  title: string;
  objectType: ObjectType;
  area?: number;
  /** ЖК or district — public, no apartment number */
  complex?: string;
  /**
   * Hero on case page («Главное фото кейса»).
   * May include the bear in the interior. Path or color `#070B14`.
   */
  cover: string;
  /**
   * Catalog grid preview («Обложка»), 4∶3 — no bear.
   * Required whenever `cover` is an image with the mascot.
   * Own `oblojka` (not placeholder) must also appear in `gallery` at position 3, 4, or 5.
   */
  card?: string;
  summary?: string;
  /** Finished renovation photos — main gallery block (include own card/oblojka at slot 3–5) */
  gallery?: (string | CaseGalleryItem)[];
  /** Before photos — separate block after gallery + videos */
  galleryBefore?: (string | CaseGalleryItem)[];
  plan?: string;
  projectPdf?: string;
  videos?: CaseVideo[];
  reviewVideo?: string;
  reviewPoster?: string;
  /** Hidden from catalog until ready */
  hidden?: boolean;
};

export const OBJECT_FILTERS = [
  { id: "all", label: "Все" },
  { id: "apartment", label: "Квартиры" },
  { id: "house", label: "Дома" },
  { id: "commercial", label: "Коммерция" },
] as const;

export const AREA_FILTERS = [
  { id: "all", label: "Все площади", min: 0, max: Infinity },
  { id: "to50", label: "до 50 м²", min: 0, max: 50 },
  { id: "50-80", label: "50–80 м²", min: 50, max: 80 },
  { id: "80-120", label: "80–120 м²", min: 80, max: 120 },
  { id: "120+", label: "120+ м²", min: 120, max: Infinity },
] as const;

/** Catalog order: fullest covers & strongest interiors first, then thinner cases. */
export const cases: RenovationCase[] = [
  {
    slug: "limonariy",
    title: "ЖК Лимонарий",
    objectType: "apartment",
    area: 82,
    complex: "Лимонарий",
    cover: "/cases/limonariy/cover.webp",
    card: "/cases/limonariy/oblojka.webp",
    gallery: [
      "/cases/limonariy/gallery/01.webp",
      "/cases/limonariy/gallery/02.webp",
      "/cases/limonariy/gallery/03.webp",
      "/cases/limonariy/gallery/04.webp",
      "/cases/limonariy/oblojka.webp",
      "/cases/limonariy/gallery/05.webp",
      "/cases/limonariy/gallery/06.webp",
      "/cases/limonariy/gallery/07.webp",
      "/cases/limonariy/gallery/08.webp",
    ],
    videos: [
      {
        src: "/cases/limonariy/after.mp4",
        poster: "/cases/limonariy/cover.webp",
        label: "После ремонта",
      },
    ],
  },
  {
    slug: "imperial",
    title: "ЖК Империал",
    objectType: "apartment",
    area: 72,
    complex: "Империал",
    cover: "/cases/imperial/cover.webp",
    card: "/cases/imperial/oblojka.webp",
    gallery: [
      "/cases/imperial/gallery/01.webp",
      "/cases/imperial/gallery/02.webp",
      "/cases/imperial/gallery/03.webp",
      "/cases/imperial/oblojka.webp",
      "/cases/imperial/gallery/04.webp",
      "/cases/imperial/gallery/05.webp",
      "/cases/imperial/gallery/06.webp",
      "/cases/imperial/gallery/07.webp",
      "/cases/imperial/gallery/08.webp",
      "/cases/imperial/gallery/09.webp",
      "/cases/imperial/gallery/10.webp",
      "/cases/imperial/gallery/11.webp",
      "/cases/imperial/gallery/12.webp",
      "/cases/imperial/gallery/13.webp",
      "/cases/imperial/gallery/14.webp",
      "/cases/imperial/gallery/15.webp",
      "/cases/imperial/gallery/16.webp",
    ],
    videos: [
      {
        src: "/cases/imperial/after.mp4",
        poster: "/cases/imperial/cover.webp",
        label: "После ремонта",
      },
    ],
  },
  {
    slug: "nesterovsky",
    title: "ЖК Нестеровский",
    objectType: "apartment",
    area: 46,
    complex: "Нестеровский",
    cover: "/cases/nesterovsky/cover.webp",
    card: "/cases/nesterovsky/oblojka.webp",
    gallery: [
      "/cases/nesterovsky/gallery/01.webp",
      "/cases/nesterovsky/gallery/02.webp",
      "/cases/nesterovsky/gallery/03.webp",
      "/cases/nesterovsky/oblojka.webp",
      "/cases/nesterovsky/gallery/04.webp",
      "/cases/nesterovsky/gallery/05.webp",
      "/cases/nesterovsky/gallery/06.webp",
      "/cases/nesterovsky/gallery/07.webp",
      "/cases/nesterovsky/gallery/08.webp",
      "/cases/nesterovsky/gallery/09.webp",
    ],
    videos: [
      {
        src: "/cases/nesterovsky/after.mp4",
        poster: "/cases/nesterovsky/cover.webp",
        label: "После ремонта",
      },
    ],
  },
  {
    slug: "cottage-cvety-bashkirii",
    title: "Коттедж Цветы Башкирии",
    objectType: "house",
    area: 160,
    complex: "Цветы Башкирии",
    cover: "/cases/cottage-cvety-bashkirii/cover.webp",
    card: "/cases/cottage-cvety-bashkirii/oblojka.webp",
    gallery: [
      "/cases/cottage-cvety-bashkirii/gallery/01.webp",
      "/cases/cottage-cvety-bashkirii/gallery/02.webp",
      "/cases/cottage-cvety-bashkirii/gallery/03.webp",
      "/cases/cottage-cvety-bashkirii/oblojka.webp",
      "/cases/cottage-cvety-bashkirii/gallery/04.webp",
      "/cases/cottage-cvety-bashkirii/gallery/05.webp",
      "/cases/cottage-cvety-bashkirii/gallery/06.webp",
      "/cases/cottage-cvety-bashkirii/gallery/07.webp",
      "/cases/cottage-cvety-bashkirii/gallery/08.webp",
      "/cases/cottage-cvety-bashkirii/gallery/09.webp",
      "/cases/cottage-cvety-bashkirii/gallery/10.webp",
      "/cases/cottage-cvety-bashkirii/gallery/11.webp",
      "/cases/cottage-cvety-bashkirii/gallery/12.webp",
      "/cases/cottage-cvety-bashkirii/gallery/13.webp",
      "/cases/cottage-cvety-bashkirii/gallery/14.webp",
      "/cases/cottage-cvety-bashkirii/gallery/15.webp",
    ],
    videos: [
      {
        src: "/cases/cottage-cvety-bashkirii/after.mp4",
        poster: "/cases/cottage-cvety-bashkirii/cover.webp",
        label: "После ремонта",
      },
    ],
  },
  {
    slug: "barsuanbashevo",
    title: "Коттедж с. Барсуанбашево",
    objectType: "house",
    area: 190,
    cover: "/cases/barsuanbashevo/cover.webp",
    card: "/cases/barsuanbashevo/oblojka.webp",
    gallery: [
      "/cases/barsuanbashevo/gallery/01.webp",
      "/cases/barsuanbashevo/gallery/02.webp",
      "/cases/barsuanbashevo/oblojka.webp",
      "/cases/barsuanbashevo/gallery/03.webp",
      "/cases/barsuanbashevo/gallery/04.webp",
      "/cases/barsuanbashevo/gallery/05.webp",
      "/cases/barsuanbashevo/gallery/06.webp",
      "/cases/barsuanbashevo/gallery/07.webp",
      "/cases/barsuanbashevo/gallery/08.webp",
      "/cases/barsuanbashevo/gallery/09.webp",
      "/cases/barsuanbashevo/gallery/10.webp",
      "/cases/barsuanbashevo/gallery/11.webp",
      "/cases/barsuanbashevo/gallery/12.webp",
      "/cases/barsuanbashevo/gallery/13.webp",
      "/cases/barsuanbashevo/gallery/14.webp",
      "/cases/barsuanbashevo/gallery/15.webp",
      "/cases/barsuanbashevo/gallery/16.webp",
      "/cases/barsuanbashevo/gallery/17.webp",
    ],
  },
  {
    slug: "greenwich",
    title: "ЖК Гринвич",
    objectType: "apartment",
    area: 75,
    complex: "Гринвич",
    cover: "/cases/greenwich/cover.webp",
    card: "/cases/greenwich/oblojka.webp",
    plan: "/cases/greenwich/plan-new.webp",
    gallery: [
      "/cases/greenwich/gallery/07.webp",
      "/cases/greenwich/gallery/08.webp",
      "/cases/greenwich/gallery/09.webp",
      "/cases/greenwich/oblojka.webp",
      "/cases/greenwich/gallery/10.webp",
      "/cases/greenwich/gallery/11.webp",
      "/cases/greenwich/gallery/12.webp",
      "/cases/greenwich/gallery/13.webp",
      "/cases/greenwich/gallery/14.webp",
      "/cases/greenwich/gallery/01.webp",
      "/cases/greenwich/gallery/02.webp",
      "/cases/greenwich/gallery/03.webp",
      "/cases/greenwich/gallery/05.webp",
      "/cases/greenwich/gallery/06.webp",
      "/cases/greenwich/gallery/15.webp",
      "/cases/greenwich/gallery/16.webp",
      "/cases/greenwich/gallery/17.webp",
      "/cases/greenwich/gallery/18.webp",
    ],
  },
  {
    slug: "senator",
    title: "ЖК Сенатор",
    objectType: "apartment",
    area: 36,
    complex: "Сенатор",
    cover: "/cases/senator/cover.webp",
    card: "/cases/senator/oblojka.webp",
    gallery: [
      "/cases/senator/gallery/10.webp",
      "/cases/senator/gallery/09.webp",
      "/cases/senator/gallery/03.webp",
      "/cases/senator/gallery/06.webp",
      "/cases/senator/oblojka.webp",
      "/cases/senator/gallery/05.webp",
      "/cases/senator/gallery/01.webp",
      "/cases/senator/gallery/02.webp",
      "/cases/senator/gallery/04.webp",
      "/cases/senator/gallery/07.webp",
      "/cases/senator/gallery/08.webp",
    ],
    videos: [
      {
        src: "/cases/senator/after.mp4",
        poster: "/cases/senator/cover.webp",
        label: "После ремонта",
      },
    ],
    galleryBefore: [
      "/cases/senator/gallery-before/01.webp",
      "/cases/senator/gallery-before/02.webp",
      "/cases/senator/gallery-before/03.webp",
      "/cases/senator/gallery-before/04.webp",
      "/cases/senator/gallery-before/05.webp",
      "/cases/senator/gallery-before/06.webp",
      "/cases/senator/gallery-before/07.webp",
    ],
  },
  {
    slug: "grani",
    title: "ЖК Грани",
    objectType: "apartment",
    area: 72,
    complex: "Грани",
    cover: "/cases/grani/cover.webp",
    card: "/cases/grani/oblojka.webp",
    gallery: [
      "/cases/grani/gallery/01.webp",
      "/cases/grani/gallery/02.webp",
      "/cases/grani/gallery/03.webp",
      "/cases/grani/oblojka.webp",
      "/cases/grani/gallery/04.webp",
      "/cases/grani/gallery/05.webp",
    ],
    galleryBefore: [
      "/cases/grani/gallery-before/01.webp",
      "/cases/grani/gallery-before/02.webp",
      "/cases/grani/gallery-before/03.webp",
      "/cases/grani/gallery-before/04.webp",
      "/cases/grani/gallery-before/05.webp",
      "/cases/grani/gallery-before/06.webp",
      "/cases/grani/gallery-before/07.webp",
    ],
  },
  {
    slug: "spatara",
    title: "ЖК Город природы",
    objectType: "apartment",
    area: 58,
    complex: "Город природы",
    cover: "/cases/spatara/cover.webp",
    card: "/cases/spatara/oblojka.webp",
    plan: "/cases/spatara/plan-new.webp",
    gallery: [
      "/cases/spatara/gallery/01.webp",
      "/cases/spatara/gallery/02.webp",
      "/cases/spatara/gallery/03.webp",
      "/cases/spatara/oblojka.webp",
      "/cases/spatara/gallery/04.webp",
      "/cases/spatara/gallery/05.webp",
      "/cases/spatara/gallery/06.webp",
      "/cases/spatara/gallery/07.webp",
      "/cases/spatara/gallery/08.webp",
      "/cases/spatara/gallery/09.webp",
      "/cases/spatara/gallery/10.webp",
      "/cases/spatara/gallery/11.webp",
    ],
    videos: [
      {
        src: "/cases/spatara/after.mp4",
        poster: "/cases/spatara/review-poster.webp",
        label: "После ремонта",
      },
    ],
  },
  {
    slug: "gran-familia",
    title: "ЖК Grand Family",
    objectType: "apartment",
    area: 50,
    complex: "Grand Family",
    cover: "/cases/gran-familia/cover.webp",
    card: "/cases/gran-familia/oblojka.webp",
    summary:
      "Новостройка, ремонт «стандарт». Около 50 м², ориентировочно 70 рабочих дней.",
    gallery: [
      "/cases/gran-familia/gallery/01.webp",
      "/cases/gran-familia/gallery/02.webp",
      "/cases/gran-familia/gallery/03.webp",
      "/cases/gran-familia/gallery/04.webp",
      "/cases/gran-familia/oblojka.webp",
      "/cases/gran-familia/gallery/05.webp",
      "/cases/gran-familia/gallery/06.webp",
      "/cases/gran-familia/gallery/07.webp",
      "/cases/gran-familia/gallery/08.webp",
      "/cases/gran-familia/gallery/09.webp",
    ],
    videos: [
      {
        src: "/cases/gran-familia/after.mp4",
        poster: "/cases/gran-familia/cover.webp",
        label: "После ремонта",
      },
    ],
  },
  {
    slug: "hart-development",
    title: "Офис Hart Development",
    objectType: "commercial",
    area: 120,
    cover: "/cases/hart-development/cover.webp",
    card: "/cases/hart-development/oblojka.webp",
    gallery: [
      "/cases/hart-development/gallery/01.webp",
      "/cases/hart-development/gallery/02.webp",
      "/cases/hart-development/oblojka.webp",
      "/cases/hart-development/gallery/03.webp",
    ],
    videos: [
      {
        src: "/cases/hart-development/after.mp4",
        poster: "/cases/hart-development/review-poster.webp",
        label: "После ремонта",
      },
    ],
  },
  {
    slug: "promeditsina",
    title: "Офис ПроМедицина",
    objectType: "commercial",
    area: 480,
    complex: "ПроМедицина",
    cover: "/cases/promeditsina/cover.webp",
    card: "/cases/promeditsina/oblojka.webp",
    gallery: [
      "/cases/promeditsina/gallery/01.webp",
      "/cases/promeditsina/gallery/02.webp",
      "/cases/promeditsina/gallery/03.webp",
      "/cases/promeditsina/oblojka.webp",
      "/cases/promeditsina/gallery/04.webp",
      "/cases/promeditsina/gallery/05.webp",
      "/cases/promeditsina/gallery/06.webp",
      "/cases/promeditsina/gallery/07.webp",
      "/cases/promeditsina/gallery/08.webp",
      "/cases/promeditsina/gallery/09.webp",
    ],
    videos: [
      {
        src: "/cases/promeditsina/after.mp4",
        poster: "/cases/promeditsina/review-poster.webp",
        label: "После ремонта",
      },
    ],
  },
  {
    slug: "bystro-lunch",
    title: "Кафе Быстро Ланч",
    objectType: "commercial",
    area: 80,
    cover: "/cases/bystro-lunch/cover.webp",
    card: "/cases/bystro-lunch/oblojka.webp",
    gallery: [
      "/cases/bystro-lunch/gallery/01.webp",
      "/cases/bystro-lunch/gallery/02.webp",
      "/cases/bystro-lunch/gallery/03.webp",
      "/cases/bystro-lunch/oblojka.webp",
      "/cases/bystro-lunch/gallery/04.webp",
      "/cases/bystro-lunch/gallery/05.webp",
      "/cases/bystro-lunch/gallery/06.webp",
      "/cases/bystro-lunch/gallery/07.webp",
      "/cases/bystro-lunch/gallery/08.webp",
      "/cases/bystro-lunch/gallery/09.webp",
    ],
    galleryBefore: [
      "/cases/bystro-lunch/gallery-before/01.webp",
      "/cases/bystro-lunch/gallery-before/02.webp",
      "/cases/bystro-lunch/gallery-before/03.webp",
      "/cases/bystro-lunch/gallery-before/04.webp",
      "/cases/bystro-lunch/gallery-before/05.webp",
    ],
  },
  {
    slug: "murzina",
    title: "ЖК Цветы Башкирии",
    objectType: "apartment",
    area: 35,
    complex: "Цветы Башкирии",
    cover: "/cases/murzina/cover.webp",
    card: "/cases/murzina/oblojka.webp",
    plan: "/cases/murzina/plan-new.webp",
    gallery: [
      "/cases/murzina/gallery/01.webp",
      "/cases/murzina/gallery/02.webp",
      "/cases/murzina/oblojka.webp",
      "/cases/murzina/gallery/03.webp",
    ],
  },
  {
    slug: "chernikovka-stalinka",
    title: "ул. Ульяновых",
    objectType: "apartment",
    area: 58,
    cover: "/cases/chernikovka-stalinka/cover.webp",
    card: "/cases/chernikovka-stalinka/oblojka.webp",
    gallery: [
      "/cases/chernikovka-stalinka/gallery/06.webp",
      "/cases/chernikovka-stalinka/gallery/11.webp",
      "/cases/chernikovka-stalinka/gallery/09.webp",
      "/cases/chernikovka-stalinka/oblojka.webp",
      "/cases/chernikovka-stalinka/gallery/01.webp",
      "/cases/chernikovka-stalinka/gallery/02.webp",
      "/cases/chernikovka-stalinka/gallery/04.webp",
      "/cases/chernikovka-stalinka/gallery/05.webp",
      "/cases/chernikovka-stalinka/gallery/07.webp",
      "/cases/chernikovka-stalinka/gallery/08.webp",
      "/cases/chernikovka-stalinka/gallery/10.webp",
    ],
    videos: [
      {
        src: "/cases/chernikovka-stalinka/after.mp4",
        poster: "/cases/chernikovka-stalinka/cover.webp",
        label: "После ремонта",
      },
    ],
    galleryBefore: [
      "/cases/chernikovka-stalinka/gallery-before/01.webp",
      "/cases/chernikovka-stalinka/gallery-before/02.webp",
      "/cases/chernikovka-stalinka/gallery-before/03.webp",
      "/cases/chernikovka-stalinka/gallery-before/04.webp",
      "/cases/chernikovka-stalinka/gallery-before/05.webp",
      "/cases/chernikovka-stalinka/gallery-before/06.webp",
    ],
  },
  {
    slug: "internatsionalnaya",
    title: "ул. Интернациональная",
    objectType: "apartment",
    area: 43,
    complex: "Интернациональная",
    cover: "/cases/internatsionalnaya/cover.webp",
    card: "/cases/internatsionalnaya/oblojka.webp",
    summary:
      "Вторичное жильё. Около 43 м², ориентировочно 70 рабочих дней.",
    gallery: [
      "/cases/internatsionalnaya/gallery/01.webp",
      "/cases/internatsionalnaya/gallery/02.webp",
      "/cases/internatsionalnaya/oblojka.webp",
      "/cases/internatsionalnaya/gallery/03.webp",
      "/cases/internatsionalnaya/gallery/04.webp",
      "/cases/internatsionalnaya/gallery/05.webp",
      "/cases/internatsionalnaya/gallery/06.webp",
      "/cases/internatsionalnaya/gallery/07.webp",
      "/cases/internatsionalnaya/gallery/08.webp",
      "/cases/internatsionalnaya/gallery/09.webp",
      "/cases/internatsionalnaya/gallery/10.webp",
      "/cases/internatsionalnaya/gallery/11.webp",
      "/cases/internatsionalnaya/gallery/12.webp",
    ],
    videos: [
      {
        src: "/cases/internatsionalnaya/after.mp4",
        poster: "/cases/internatsionalnaya/cover.webp",
        label: "После ремонта",
      },
    ],
  },
  {
    slug: "kvartal-entuziastov",
    title: "ЖК Квартал энтузиастов",
    objectType: "apartment",
    area: 45,
    complex: "Квартал энтузиастов",
    cover: "/cases/kvartal-entuziastov/cover.webp",
    card: "/cases/kvartal-entuziastov/oblojka.webp",
    summary:
      "Вторичное жильё, ремонт «стандарт» под сдачу. Около 45 м², ориентировочно 50 рабочих дней.",
    gallery: [
      "/cases/kvartal-entuziastov/gallery/01.webp",
      "/cases/kvartal-entuziastov/gallery/02.webp",
      "/cases/kvartal-entuziastov/oblojka.webp",
      "/cases/kvartal-entuziastov/gallery/03.webp",
      "/cases/kvartal-entuziastov/gallery/04.webp",
      "/cases/kvartal-entuziastov/gallery/05.webp",
      "/cases/kvartal-entuziastov/gallery/06.webp",
      "/cases/kvartal-entuziastov/gallery/07.webp",
      "/cases/kvartal-entuziastov/gallery/08.webp",
      "/cases/kvartal-entuziastov/gallery/09.webp",
      "/cases/kvartal-entuziastov/gallery/10.webp",
    ],
    videos: [
      {
        src: "/cases/kvartal-entuziastov/after.mp4",
        poster: "/cases/kvartal-entuziastov/cover.webp",
        label: "После ремонта",
      },
    ],
  },
  {
    slug: "novoselov",
    title: "ул. Новоселов",
    objectType: "apartment",
    area: 40,
    complex: "Инорс",
    cover: "/cases/novoselov/cover.webp",
    card: "/cases/novoselov/oblojka.webp",
    summary:
      "Новостройка. Около 40 м², ориентировочно 50 рабочих дней.",
    gallery: [
      "/cases/novoselov/gallery/01.webp",
      "/cases/novoselov/gallery/02.webp",
      "/cases/novoselov/gallery/magazine.webp",
      "/cases/novoselov/oblojka.webp",
      "/cases/novoselov/gallery/04.webp",
      "/cases/novoselov/gallery/05.webp",
      "/cases/novoselov/gallery/06.webp",
      "/cases/novoselov/gallery/07.webp",
      "/cases/novoselov/gallery/08.webp",
      "/cases/novoselov/gallery/09.webp",
      "/cases/novoselov/gallery/10.webp",
      "/cases/novoselov/gallery/11.webp",
    ],
    videos: [
      {
        src: "/cases/novoselov/after.mp4",
        poster: "/cases/novoselov/cover.webp",
        label: "После ремонта",
      },
    ],
  },
  {
    slug: "petropavlovsky",
    hidden: true,
    title: "ЖК Петропавловский",
    objectType: "apartment",
    complex: "Петропавловский",
    cover: "/placeholders/repair-in-progress/cover-02.webp",
    card: "/placeholders/repair-in-progress/card-02.webp",
    videos: [
      {
        src: "/cases/petropavlovsky/after.mp4",
        poster: "/cases/petropavlovsky/review-poster.webp",
        label: "После ремонта",
      },
    ],
    galleryBefore: [
      "/cases/petropavlovsky/gallery-before/01.webp",
      "/cases/petropavlovsky/gallery-before/02.webp",
      "/cases/petropavlovsky/gallery-before/03.webp",
      "/cases/petropavlovsky/gallery-before/04.webp",
      "/cases/petropavlovsky/gallery-before/05.webp",
    ],
  },
  {
    slug: "marmyleva",
    hidden: true,
    title: "Коттедж д. Мармылево",
    objectType: "house",
    area: 105,
    cover: "/placeholders/repair-in-progress/cover-01.webp",
    card: "/placeholders/repair-in-progress/card-01.webp",
    videos: [
      {
        src: "/cases/marmyleva/after.mp4",
        poster: "/cases/marmyleva/video-poster.webp",
        label: "Видео",
      },
    ],
    galleryBefore: [
      "/cases/marmyleva/gallery-before/01.webp",
      "/cases/marmyleva/gallery-before/02.webp",
      "/cases/marmyleva/gallery-before/03.webp",
      "/cases/marmyleva/gallery-before/04.webp",
      "/cases/marmyleva/gallery-before/05.webp",
    ],
  },
  {
    slug: "cottage",
    hidden: true,
    title: "Коттедж",
    objectType: "house",
    cover: "/placeholders/repair-in-progress/cover-04.webp",
    card: "/placeholders/repair-in-progress/card-04.webp",
    videos: [
      {
        src: "/cases/cottage/after.mp4",
        poster: "/cases/cottage/review-poster.webp",
        label: "После ремонта",
      },
    ],
  },
  {
    slug: "cottage-large",
    hidden: true,
    title: "Коттедж",
    objectType: "house",
    area: 160,
    cover: "/placeholders/repair-in-progress/cover-05.webp",
    card: "/placeholders/repair-in-progress/card-05.webp",
    videos: [
      {
        src: "/cases/cottage-large/after.mp4",
        poster: "/cases/cottage-large/review-poster.webp",
        label: "После ремонта",
      },
    ],
  },
  {
    slug: "senator-alt",
    hidden: true,
    title: "ЖК Сенатор",
    objectType: "apartment",
    complex: "Сенатор",
    cover: "/placeholders/repair-in-progress/cover-06.webp",
    card: "/placeholders/repair-in-progress/card-06.webp",
    videos: [
      {
        src: "/cases/senator-alt/after.mp4",
        poster: "/cases/senator-alt/review-poster.webp",
        label: "После ремонта",
      },
    ],
  },
  {
    slug: "rylskogo",
    hidden: true,
    title: "ул. Рыльского",
    objectType: "apartment",
    area: 82,
    cover: "/placeholders/repair-in-progress/cover-02.webp",
    card: "/placeholders/repair-in-progress/card-02.webp",
    plan: "/cases/rylskogo/plan-new.webp",
    videos: [
      {
        src: "/cases/rylskogo/after.mp4",
        poster: "/cases/rylskogo/review-poster.webp",
        label: "После ремонта",
      },
    ],
  },
  {
    slug: "videneevsky",
    hidden: true,
    title: "ЖК Виденеевский",
    objectType: "apartment",
    area: 77,
    complex: "Виденеевский",
    cover: "/placeholders/repair-in-progress/cover-01.webp",
    card: "/placeholders/repair-in-progress/card-01.webp",
    plan: "/cases/videneevsky/plan.webp",
    galleryBefore: [
      "/cases/videneevsky/gallery-before/01.webp",
      "/cases/videneevsky/gallery-before/02.webp",
      "/cases/videneevsky/gallery-before/03.webp",
      "/cases/videneevsky/gallery-before/04.webp",
      "/cases/videneevsky/gallery-before/05.webp",
    ],
  },
  {
    slug: "letchikov",
    hidden: true,
    title: "ул. Летчиков",
    objectType: "apartment",
    area: 40,
    cover: "/placeholders/repair-in-progress/cover-05.webp",
    card: "/placeholders/repair-in-progress/card-05.webp",
    plan: "/cases/letchikov/plan-new.webp",
    galleryBefore: [
      "/cases/letchikov/gallery-before/01.webp",
      "/cases/letchikov/gallery-before/02.webp",
      "/cases/letchikov/gallery-before/03.webp",
      "/cases/letchikov/gallery-before/04.webp",
      "/cases/letchikov/gallery-before/05.webp",
      "/cases/letchikov/gallery-before/06.webp",
    ],
  },
  {
    slug: "yarkiy",
    hidden: true,
    title: "ЖК Яркий",
    objectType: "apartment",
    complex: "Яркий",
    cover: "/placeholders/repair-in-progress/cover-03.webp",
    card: "/placeholders/repair-in-progress/card-03.webp",
    galleryBefore: [
      "/cases/yarkiy/gallery-before/01.webp",
      "/cases/yarkiy/gallery-before/02.webp",
      "/cases/yarkiy/gallery-before/03.webp",
      "/cases/yarkiy/gallery-before/04.webp",
      "/cases/yarkiy/gallery-before/05.webp",
      "/cases/yarkiy/gallery-before/06.webp",
      "/cases/yarkiy/gallery-before/07.webp",
    ],
  },
  {
    slug: "pushkina",
    hidden: true,
    title: "ул. Пушкина",
    objectType: "apartment",
    cover: "/placeholders/repair-in-progress/cover-04.webp",
    card: "/placeholders/repair-in-progress/card-04.webp",
    galleryBefore: [
      "/cases/pushkina/gallery-before/01.webp",
      "/cases/pushkina/gallery-before/02.webp",
      "/cases/pushkina/gallery-before/03.webp",
      "/cases/pushkina/gallery-before/04.webp",
      "/cases/pushkina/gallery-before/05.webp",
      "/cases/pushkina/gallery-before/06.webp",
    ],
  },
  {
    slug: "cottage-december",
    hidden: true,
    title: "Коттедж",
    objectType: "house",
    cover: "/placeholders/repair-in-progress/cover-05.webp",
    card: "/placeholders/repair-in-progress/card-05.webp",
    galleryBefore: [
      "/cases/cottage-december/gallery-before/01.webp",
      "/cases/cottage-december/gallery-before/02.webp",
      "/cases/cottage-december/gallery-before/03.webp",
      "/cases/cottage-december/gallery-before/04.webp",
      "/cases/cottage-december/gallery-before/05.webp",
      "/cases/cottage-december/gallery-before/06.webp",
    ],
  },
  {
    slug: "nagaevsky-park",
    hidden: true,
    title: "Коттедж Нагаевский парк",
    objectType: "house",
    cover: "/placeholders/repair-in-progress/cover-06.webp",
    card: "/placeholders/repair-in-progress/card-06.webp",
    galleryBefore: [
      "/cases/nagaevsky-park/gallery-before/01.webp",
      "/cases/nagaevsky-park/gallery-before/02.webp",
      "/cases/nagaevsky-park/gallery-before/03.webp",
      "/cases/nagaevsky-park/gallery-before/04.webp",
      "/cases/nagaevsky-park/gallery-before/05.webp",
      "/cases/nagaevsky-park/gallery-before/06.webp",
    ],
  },
  {
    slug: "shmitdovo",
    hidden: true,
    title: "п. Шмидтово",
    objectType: "house",
    area: 91,
    cover: "/placeholders/repair-in-progress/cover-02.webp",
    card: "/placeholders/repair-in-progress/card-02.webp",
    plan: "/cases/shmitdovo/plan.png",
  },
  {
    slug: "novoland",
    hidden: true,
    title: "ЖК Новолэнд",
    objectType: "apartment",
    area: 50,
    complex: "Новолэнд",
    cover: "/placeholders/repair-in-progress/cover-03.webp",
    card: "/placeholders/repair-in-progress/card-03.webp",
    plan: "/cases/novoland/plan.png",
  },
  {
    slug: "ayskaya",
    hidden: true,
    title: "ул. Айская",
    objectType: "apartment",
    area: 46,
    cover: "/placeholders/repair-in-progress/cover-04.webp",
    card: "/placeholders/repair-in-progress/card-04.webp",
    plan: "/cases/ayskaya/plan.png",
  },
  {
    slug: "gogolya",
    hidden: true,
    title: "ул. Гоголя",
    objectType: "apartment",
    area: 48,
    cover: "/placeholders/repair-in-progress/cover-05.webp",
    card: "/placeholders/repair-in-progress/card-05.webp",
    plan: "/cases/gogolya/plan.webp",
  },
  {
    slug: "cheremushki",
    hidden: true,
    title: "ЖК Черемушки",
    objectType: "apartment",
    area: 48,
    complex: "Черемушки",
    cover: "/placeholders/repair-in-progress/cover-06.webp",
    card: "/placeholders/repair-in-progress/card-06.webp",
    plan: "/cases/cheremushki/plan.webp",
  },
  {
    slug: "cheremushki-b",
    hidden: true,
    title: "ЖК Черемушки",
    objectType: "apartment",
    area: 44,
    complex: "Черемушки",
    cover: "/placeholders/repair-in-progress/cover-01.webp",
    card: "/placeholders/repair-in-progress/card-01.webp",
    plan: "/cases/cheremushki-b/plan.webp",
  },
  {
    slug: "cheremushki-c",
    hidden: true,
    title: "ЖК Черемушки",
    objectType: "apartment",
    area: 67,
    complex: "Черемушки",
    cover: "/placeholders/repair-in-progress/cover-02.webp",
    card: "/placeholders/repair-in-progress/card-02.webp",
    plan: "/cases/cheremushki-c/plan.webp",
  },
  {
    slug: "dostovalova",
    hidden: true,
    title: "ЖК Новолэнд",
    objectType: "apartment",
    area: 50,
    complex: "Новолэнд",
    cover: "/placeholders/repair-in-progress/cover-03.webp",
    card: "/placeholders/repair-in-progress/card-03.webp",
    plan: "/cases/dostovalova/plan.webp",
  },
  {
    slug: "komsomolskaya",
    hidden: true,
    title: "ЖК Сапфир",
    objectType: "apartment",
    area: 50,
    complex: "Сапфир",
    cover: "/placeholders/repair-in-progress/cover-04.webp",
    card: "/placeholders/repair-in-progress/card-04.webp",
    plan: "/cases/komsomolskaya/plan-8-59.webp",
  },
  {
    slug: "nedoshvina",
    hidden: true,
    title: "ЖК Гринвич",
    objectType: "apartment",
    area: 83,
    complex: "Гринвич",
    cover: "/placeholders/repair-in-progress/cover-01.webp",
    card: "/placeholders/repair-in-progress/card-01.webp",
    plan: "/cases/nedoshvina/plan-v2.webp",
  },
  {
    slug: "tau-haus",
    hidden: true,
    title: "ЖК Туа Хаус",
    objectType: "apartment",
    area: 44,
    complex: "Туа Хаус",
    cover: "/placeholders/repair-in-progress/cover-04.webp",
    card: "/placeholders/repair-in-progress/card-04.webp",
    plan: "/cases/tau-haus/plan.webp",
  },
  {
    slug: "divo",
    hidden: true,
    title: "ЖК Диво",
    objectType: "apartment",
    area: 52,
    complex: "Диво",
    cover: "/placeholders/repair-in-progress/cover-06.webp",
    card: "/placeholders/repair-in-progress/card-06.webp",
    plan: "/cases/divo/plan.webp",
  },
  {
    slug: "sapfir",
    hidden: true,
    title: "ЖК Сапфир",
    objectType: "apartment",
    area: 45,
    complex: "Сапфир",
    cover: "/placeholders/repair-in-progress/cover-01.webp",
    card: "/placeholders/repair-in-progress/card-01.webp",
    plan: "/cases/sapfir/plan-new.webp",
  },
];

export function isImageCover(cover: string): boolean {
  return cover.startsWith("/") || cover.startsWith("http");
}

/** Catalog preview: обложка without bear — never fall back to hero image. */
export function catalogPreviewSrc(item: RenovationCase): string {
  if (item.card) return withBasePath(item.card);
  if (!isImageCover(item.cover)) return item.cover;
  return "#070B14";
}

export function publishedCases(): RenovationCase[] {
  return cases.filter((item) => !item.hidden);
}

/** Unique ЖК / complex names for catalog filter, sorted. */
export function catalogComplexes(): string[] {
  const names = new Set<string>();
  for (const item of publishedCases()) {
    if (item.complex) names.add(item.complex);
  }
  return [...names].sort((a, b) => a.localeCompare(b, "ru"));
}

/** Area chips that match at least one published case (skip empty buckets from hidden drafts). */
export function catalogAreaFilters() {
  const published = publishedCases();
  return AREA_FILTERS.filter((rule) => {
    if (rule.id === "all") return true;
    return published.some((item) => {
      if (item.area == null) return false;
      return (
        item.area >= rule.min &&
        (rule.max === Infinity || item.area <= rule.max)
      );
    });
  });
}

export function getCaseBySlug(slug: string): RenovationCase | undefined {
  return publishedCases().find((item) => item.slug === slug);
}

export function objectTypeLabel(type: ObjectType): string {
  switch (type) {
    case "apartment":
      return "Квартира";
    case "house":
      return "Дом";
    case "commercial":
      return "Коммерция";
    default: {
      const _exhaustive: never = type;
      return _exhaustive;
    }
  }
}

export function gallerySrc(item: string | CaseGalleryItem): string {
  const src = typeof item === "string" ? item : item.src;
  return withBasePath(src);
}
