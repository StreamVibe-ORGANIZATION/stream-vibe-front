export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterGroup {
  title: string;
  links: FooterLink[];
}

export const footerGroups: FooterGroup[] = [
  {
    title: "home",
    links: [
      { label: "categories", href: "/#categories" },
      { label: "devices", href: "/#devices" },
      { label: "pricing", href: "/#pricing" },
      { label: "faq", href: "/#faq" },
    ],
  },
  {
    title: "movies",
    links: [
      { label: "genres", href: "/movies-shows#genres" },
      { label: "trending", href: "/movies-shows#trending" },
      { label: "newRelease", href: "/movies-shows#new-release" },
      { label: "popular", href: "/movies-shows#popular" },
    ],
  },
  {
    title: "shows",
    links: [
      { label: "genres", href: "/movies-shows#shows-genres" },
      { label: "trending", href: "/movies-shows#shows-trending" },
      { label: "newRelease", href: "/movies-shows#shows-new-release" },
      { label: "popular", href: "/movies-shows#shows-popular" },
    ],
  },
  {
    title: "support",
    links: [{ label: "contactUs", href: "/support" }],
  },
  {
    title: "subscription",
    links: [
      { label: "plans", href: "/subscriptions#plans" },
      { label: "features", href: "/subscriptions#features" },
    ],
  },
];
