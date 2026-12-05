export interface Plan {
  id: number;
  slug: "basic" | "standard" | "premium";
  monthlyPrice: number;
}

export const plans: Plan[] = [
  {
    id: 1,
    slug: "basic",
    monthlyPrice: 9.99,
  },
  {
    id: 2,
    slug: "standard",
    monthlyPrice: 12.99,
  },
  {
    id: 3,
    slug: "premium",
    monthlyPrice: 14.99,
  },
];
