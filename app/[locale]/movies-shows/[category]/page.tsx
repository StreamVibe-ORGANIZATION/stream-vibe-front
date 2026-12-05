import { Suspense } from "react";
import { notFound } from "next/navigation";
import { categories } from "@/features/landing/constants/categories";
import CategoryContent from "../../../../features/movies-shows/components/composite/CategoryCountent";

interface CategoryPageProps {
  params: Promise<{
    category: string;
  }>;
}

export function generateStaticParams() {
  return categories.map((category) => ({
    category: category.slug,
  }));
}

const CategoryPageContent = async ({ params }: CategoryPageProps) => {
  const { category } = await params;

  const selectedCategory = categories.find((item) => item.slug === category);

  if (!selectedCategory) {
    notFound();
  }

  return <CategoryContent category={selectedCategory} />;
};

const CategoryPage = ({ params }: CategoryPageProps) => {
  return (
    <Suspense fallback={<p className="text-white">Loading...</p>}>
      <CategoryPageContent params={params} />
    </Suspense>
  );
};

export default CategoryPage;
