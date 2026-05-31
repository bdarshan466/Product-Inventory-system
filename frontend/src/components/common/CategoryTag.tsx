import type { Category } from '@/types';
import { getCategoryColorClass } from '@/styles/categoryColors';

interface CategoryTagProps {
  categories: Category[];
}

export default function CategoryTag({ categories }: CategoryTagProps) {
  if (categories.length === 0) {
    return <span className="text-xs text-gray-400">—</span>;
  }

  return (
    <div className="flex flex-wrap gap-1.5">
      {categories.map((category) => (
        <span
          key={category._id}
          className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ${getCategoryColorClass(category.name)}`}
        >
          {category.name}
        </span>
      ))}
    </div>
  );
}
