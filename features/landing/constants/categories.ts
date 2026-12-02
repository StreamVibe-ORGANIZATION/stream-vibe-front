export interface Movie {
  id: number;
  title: string;
  poster: string;
  duration: string;
  views: number;
  rating: number;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  images: string[];
  movies: Movie[];
}

export const categories: Category[] = [
  {
    id: 1,
    name: "Action",
    slug: "action",
    images: ["action-1.svg", "action-2.svg", "action-3.svg", "action-4.svg"],
    movies: [
      {
        id: 1,
        title: "Final Mission",
        poster: "action-1.svg",
        duration: "1h 45min",
        views: 12000,
        rating: 8.4,
      },
      {
        id: 2,
        title: "Beyond the City",
        poster: "action-2.svg",
        duration: "2h 10min",
        views: 18500,
        rating: 8.7,
      },
      {
        id: 3,
        title: "Last Escape",
        poster: "action-3.svg",
        duration: "1h 50min",
        views: 9200,
        rating: 7.9,
      },
      {
        id: 4,
        title: "Night Runner",
        poster: "action-4.svg",
        duration: "2h 5min",
        views: 14300,
        rating: 8.2,
      },
    ],
  },
  {
    id: 2,
    name: "Adventure",
    slug: "adventure",
    images: [
      "adventure-1.svg",
      "adventure-2.svg",
      "adventure-3.svg",
      "adventure-4.svg",
    ],
    movies: [
      {
        id: 5,
        title: "Lost Island",
        poster: "adventure-1.svg",
        duration: "2h 15min",
        views: 22000,
        rating: 8.8,
      },
      {
        id: 6,
        title: "Hidden Kingdom",
        poster: "adventure-2.svg",
        duration: "1h 55min",
        views: 16000,
        rating: 8.3,
      },
      {
        id: 7,
        title: "Across the Ocean",
        poster: "adventure-3.svg",
        duration: "1h 40min",
        views: 8700,
        rating: 7.8,
      },
      {
        id: 8,
        title: "Mountain Journey",
        poster: "adventure-4.svg",
        duration: "2h 20min",
        views: 19300,
        rating: 8.6,
      },
    ],
  },
  {
    id: 3,
    name: "Comedy",
    slug: "comedy",
    images: ["comedy-1.svg", "comedy-2.svg", "comedy-3.svg", "comedy-4.svg"],
    movies: [
      {
        id: 9,
        title: "Wrong Weekend",
        poster: "comedy-1.svg",
        duration: "1h 30min",
        views: 14500,
        rating: 7.8,
      },
      {
        id: 10,
        title: "Unexpected Guests",
        poster: "comedy-2.svg",
        duration: "1h 45min",
        views: 21000,
        rating: 8.5,
      },
      {
        id: 11,
        title: "Office Trouble",
        poster: "comedy-3.svg",
        duration: "1h 35min",
        views: 11200,
        rating: 7.9,
      },
      {
        id: 12,
        title: "Perfect Mistake",
        poster: "comedy-4.svg",
        duration: "1h 50min",
        views: 17200,
        rating: 8.1,
      },
    ],
  },
  {
    id: 4,
    name: "Drama",
    slug: "drama",
    images: ["drama-1.svg", "drama-2.svg", "drama-3.svg", "drama-4.svg"],
    movies: [
      {
        id: 13,
        title: "Second Chance",
        poster: "drama-1.svg",
        duration: "2h 5min",
        views: 25000,
        rating: 9.1,
      },
      {
        id: 14,
        title: "Letters from Home",
        poster: "drama-2.svg",
        duration: "1h 55min",
        views: 18500,
        rating: 8.6,
      },
      {
        id: 15,
        title: "Silent Promise",
        poster: "drama-3.svg",
        duration: "2h 10min",
        views: 13700,
        rating: 8.4,
      },
      {
        id: 16,
        title: "A New Beginning",
        poster: "drama-4.svg",
        duration: "1h 45min",
        views: 19800,
        rating: 8.8,
      },
    ],
  },
  {
    id: 5,
    name: "Horror",
    slug: "horror",
    images: ["horror-1.svg", "horror-2.svg", "horror-3.svg", "horror-4.svg"],
    movies: [
      {
        id: 17,
        title: "Midnight House",
        poster: "horror-1.svg",
        duration: "1h 40min",
        views: 19000,
        rating: 8.2,
      },
      {
        id: 18,
        title: "The Forgotten Room",
        poster: "horror-2.svg",
        duration: "1h 50min",
        views: 15400,
        rating: 7.9,
      },
      {
        id: 19,
        title: "Shadows",
        poster: "horror-3.svg",
        duration: "1h 35min",
        views: 12800,
        rating: 7.7,
      },
      {
        id: 20,
        title: "After Midnight",
        poster: "horror-4.svg",
        duration: "1h 55min",
        views: 22500,
        rating: 8.5,
      },
    ],
  },
];
