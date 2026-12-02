import Link from "next/link";
import { categories } from "../../../landing/constants/categories";

interface GenreNavigationProps {
  activeGenre: string;
}

const GenreNavigation = ({ activeGenre }: GenreNavigationProps) => {
  return (
    <nav className="flex gap-2.5 overflow-x-auto rounded-xl border border-[#262626] bg-[#0F0F0F] p-3 [scrollbar-width:none] xl:gap-4 xl:p-4 2xl:gap-5 2xl:p-5">
      {categories.map((category) => {
        const isActive = activeGenre === category.slug;

        return (
          <Link
            key={category.id}
            href={`/movies-shows/${category.slug}`}
            aria-current={isActive ? "page" : undefined}
            className={`shrink-0 rounded-lg px-4 py-3 text-sm font-medium transition-colors duration-300 xl:px-6 xl:text-base 2xl:px-8 2xl:py-4 2xl:text-lg ${
              isActive
                ? "bg-[#E50000] text-white"
                : "bg-[#1A1A1A] text-[#999999] hover:bg-[#262626] hover:text-white"
            }`}
          >
            {category.name}
          </Link>
        );
      })}
    </nav>
  );
};

export default GenreNavigation;
