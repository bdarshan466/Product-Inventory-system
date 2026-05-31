import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { useEffect, useRef, useState } from 'react';
import { useGetCategoriesQuery } from '@/services/rtk/categoryApi';
import { SpinnerIcon } from '@/components/common/Spinner';
import { getCategoryColorClass } from '@/styles/categoryColors';

interface MultiCategorySelectProps {
  value: string[];
  onChange: (ids: string[]) => void;
  onBlur: () => void;
  error?: string;
  touched?: boolean;
}

export default function MultiCategorySelect({
  value,
  onChange,
  onBlur,
  error,
  touched,
}: MultiCategorySelectProps) {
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
        onBlur();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onBlur]);

  const selectedCategories = categories.filter((category) =>
    value.includes(category._id),
  );

  const toggleCategory = (categoryId: string) => {
    if (value.includes(categoryId)) {
      onChange(value.filter((id) => id !== categoryId));
      return;
    }
    onChange([...value, categoryId]);
  };

  const removeCategory = (categoryId: string) => {
    onChange(value.filter((id) => id !== categoryId));
  };

  const hasError = Boolean(touched && error);

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        className={`flex w-full min-h-[40px] items-center rounded-md border px-3 py-2 text-left text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
          hasError
            ? 'border-red-300 bg-red-50/30'
            : 'border-gray-200 bg-white'
        }`}
      >
        <div className="flex flex-1 flex-wrap items-center gap-1.5">
          {selectedCategories.length === 0 ? (
            <span className="text-gray-400">Select categories…</span>
          ) : (
            selectedCategories.map((category) => (
              <span
                key={category._id}
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${getCategoryColorClass(category.name)}`}
              >
                {category.name}
                <button
                  type="button"
                  aria-label={`Remove ${category.name}`}
                  className="opacity-60 hover:opacity-100"
                  onClick={(event) => {
                    event.stopPropagation();
                    removeCategory(category._id);
                  }}
                >
                  ×
                </button>
              </span>
            ))
          )}
        </div>
        <ChevronDownIcon
          className={`ml-2 h-4 w-4 shrink-0 text-gray-400 transition-transform ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div
          className="absolute z-50 mt-1 max-h-52 w-full overflow-y-auto rounded-lg border border-gray-200 bg-white py-1 shadow-md"
          role="listbox"
          aria-multiselectable="true"
        >
          {isLoading ? (
            <div className="py-6 text-center">
              <SpinnerIcon className="mx-auto h-5 w-5 animate-spin text-indigo-500" />
            </div>
          ) : (
            categories.map((category) => (
              <div
                key={category._id}
                role="option"
                aria-selected={value.includes(category._id)}
                onClick={() => toggleCategory(category._id)}
                className="flex cursor-pointer select-none items-center gap-2.5 px-3 py-2 hover:bg-gray-50"
              >
                <input
                  type="checkbox"
                  checked={value.includes(category._id)}
                  readOnly
                  tabIndex={-1}
                  className="pointer-events-none h-4 w-4 rounded accent-indigo-600"
                />
                <span className="text-sm text-gray-700">{category.name}</span>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
