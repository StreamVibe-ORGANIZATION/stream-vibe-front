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
    title: "Home",
    links: [
      { label: "Categories", href: "/#categories" },
      { label: "Devices", href: "/#devices" },
      { label: "Pricing", href: "/#pricing" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
  {
    title: "Movies",
    links: [
      { label: "Genres", href: "/movies-shows#genres" },
      { label: "Trending", href: "/movies-shows#trending" },
      { label: "New Release", href: "/movies-shows#new-release" },
      { label: "Popular", href: "/movies-shows#popular" },
    ],
  },
  {
    title: "Shows",
    links: [
      { label: "Genres", href: "/movies-shows#shows-genres" },
      { label: "Trending", href: "/movies-shows#shows-trending" },
      { label: "New Release", href: "/movies-shows#shows-new-release" },
      { label: "Popular", href: "/movies-shows#shows-popular" },
    ],
  },
  {
    title: "Support",
    links: [{ label: "Contact Us", href: "/support" }],
  },
  {
    title: "Subscription",
    links: [
      { label: "Plans", href: "/subscriptions#plans" },
      { label: "Features", href: "/subscriptions#features" },
    ],
  },
];
