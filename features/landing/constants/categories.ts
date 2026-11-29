export interface Category {
  id: number;
  name: string;
  images: string[];
}

export const categories: Category[] = [
  {
    id: 1,
    name: "Action",
    images: ["action-1.svg", "action-2.svg", "action-3.svg", "action-4.svg"],
  },
  {
    id: 2,
    name: "Adventure",
    images: [
      "adventure-1.svg",
      "adventure-2.svg",
      "adventure-3.svg",
      "adventure-4.svg",
    ],
  },
  {
    id: 3,
    name: "Comedy",
    images: ["comedy-1.svg", "comedy-2.svg", "comedy-3.svg", "comedy-4.svg"],
  },
  {
    id: 4,
    name: "Drama",
    images: ["drama-1.svg", "drama-2.svg", "drama-3.svg", "drama-4.svg"],
  },
  {
    id: 5,
    name: "Horror",
    images: ["horror-1.svg", "horror-2.svg", "horror-3.svg", "horror-4.svg"],
  },
];
