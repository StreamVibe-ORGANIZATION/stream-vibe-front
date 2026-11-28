interface NavigationItem {
  id: number;
  name: string;
  href: string;
}

export const navigation: NavigationItem[] = [
  {
    id: 1,
    name: "Home",
    href: "/",
  },
  {
    id: 2,
    name: "Movies & Shows",
    href: "/movies-shows",
  },
  {
    id: 3,
    name: "Support",
    href: "/support",
  },
  {
    id: 4,
    name: "Subscriptions",
    href: "/subscriptions",
  },
];
