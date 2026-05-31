import { FunnelIcon } from '@heroicons/react/24/outline';
import { useEffect, useRef, useState } from 'react';
import { useGetCategoriesQuery } from '@/services/rtk/categoryApi';
import { SpinnerIcon } from '@/components/common/Spinner';

interface CategoryFilterProps {
  selectedIds: string[];
  onChange: (ids: string[]) => void;
}

export default function CategoryFilter({
  selectedIds,
  onChange,
}: CategoryFilterProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { data: categories = [], isLoading } = useGetCategoriesQuery();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleCategory = (categoryId: string) => {
    if (selectedIds.includes(categoryId)) {
      onChange(selectedIds.filter((id) => id !== categoryId));
      return;
    }
    onChange([...selectedIds, categoryId]);
  };

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        className="flex h-[34px] items-center gap-1.5 rounded-md border border-gray-200 bg-white px-3 text-sm font-medium text-gray-700 transition-colors duration-150 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1 active:bg-gray-100"
      >
        <FunnelIcon className="h-3.5 w-3.5 text-gray-400" />
        Categories
        {selectedIds.length > 0 && (
          <span className="ml-1 min-w-[18px] rounded-full bg-indigo-600 px-1.5 py-0.5 text-center text-[10px] font-semibold text-white">
            {selectedIds.length}
          </span>
        )}
      </button>

      {open && (
        <div
          className="absolute right-0 z-50 mt-1 w-56 rounded-lg border border-gray-200 bg-white py-1.5 shadow-md"
          role="listbox"
          aria-multiselectable="true"
        >
          {isLoading ? (
            <div className="flex justify-center py-4">
              <SpinnerIcon className="h-5 w-5 animate-spin text-indigo-500" />
            </div>
          ) : (
            <>
              {categories.map((category) => (
                <label
                  key={category._id}
                  className="flex cursor-pointer items-center gap-2.5 px-3 py-2 hover:bg-gray-50"
                >
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(category._id)}
                    onChange={() => toggleCategory(category._id)}
                    className="h-4 w-4 rounded accent-indigo-600"
                  />
                  <span className="text-sm text-gray-700">{category.name}</span>
                </label>
              ))}
              {selectedIds.length > 0 && (
                <div className="mt-1 border-t border-gray-100 pt-1">
                  <button
                    type="button"
                    onClick={() => onChange([])}
                    className="w-full px-3 py-2 text-left text-sm text-gray-500 hover:bg-gray-50"
                  >
                    Clear all
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
