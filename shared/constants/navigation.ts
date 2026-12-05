interface NavigationItem {
  id: number;
  name: string;
  href: string;
}

export const navigation: NavigationItem[] = [
  {
    id: 1,
    name: "home",
    href: "/",
  },
  {
    id: 2,
    name: "moviesShows",
    href: "/movies-shows",
  },
  {
    id: 3,
    name: "support",
    href: "/support",
  },
  {
    id: 4,
    name: "subscriptions",
    href: "/subscriptions",
  },
];
