export interface Plan {
  id: number;
  name: string;
  description: string;
  monthlyPrice: number;
}

export const plans: Plan[] = [
  {
    id: 1,
    name: "Basic Plan",
    description:
      "Enjoy an extensive library of movies and shows, featuring a range of content, including recently released titles.",
    monthlyPrice: 9.99,
  },
  {
    id: 2,
    name: "Standard Plan",
    description:
      "Access to a wider selection of movies and shows, including most new releases and exclusive content.",
    monthlyPrice: 12.99,
  },
  {
    id: 3,
    name: "Premium Plan",
    description:
      "Access to a widest selection of movies and shows, including all new releases and Offline Viewing.",
    monthlyPrice: 14.99,
  },
];
