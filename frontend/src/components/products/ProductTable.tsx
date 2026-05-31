import { Link } from 'react-router-dom';
import { PlusIcon } from '@heroicons/react/24/outline';
import type { ReactNode } from 'react';
import type { Product } from '@/types';
import ErrorMessage from '@/components/common/ErrorMessage';
import ProductRow from './ProductRow';

interface ProductTableProps {
  products: Product[];
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
  confirmProductId: string | null;
  onOpenConfirm: (productId: string) => void;
  onCloseConfirm: () => void;
  onDelete: (productId: string) => Promise<void>;
  emptyMessage: string;
  showClearFilters?: boolean;
  onClearFilters?: () => void;
}

function TableSkeleton() {
  return (
    <div className="divide-y divide-gray-100">
      {[...Array(5)].map((_, index) => (
        <div
          key={index}
          className="grid min-h-[56px] grid-cols-[2fr_2.5fr_1.2fr_56px] items-center gap-4 px-4"
        >
          <div className="space-y-1.5">
            <div className="h-3.5 w-3/4 animate-pulse rounded bg-gray-100" />
            <div className="h-2.5 w-1/4 animate-pulse rounded bg-gray-100" />
          </div>
          <div className="flex gap-1.5">
            <div className="h-5 w-16 animate-pulse rounded-full bg-gray-100" />
            <div className="h-5 w-20 animate-pulse rounded-full bg-gray-100" />
          </div>
          <div className="h-3 w-20 animate-pulse rounded bg-gray-100" />
          <div className="h-7 w-7 animate-pulse rounded bg-gray-100" />
        </div>
      ))}
    </div>
  );
}

function EmptyBoxIcon() {
  return (
    <svg
      className="mx-auto h-12 w-12 text-gray-300"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
      />
    </svg>
  );
}

function EmptySearchIcon() {
  return (
    <svg
      className="mx-auto h-12 w-12 text-gray-300"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14zM8 8l6 6M14 8l-6 6"
      />
    </svg>
  );
}

export default function ProductTable({
  products,
  isLoading,
  isError,
  onRetry,
  confirmProductId,
  onOpenConfirm,
  onCloseConfirm,
  onDelete,
  emptyMessage,
  showClearFilters = false,
  onClearFilters,
}: ProductTableProps) {
  const tableShell = (content: ReactNode) => (
    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
      <div className="grid grid-cols-[2fr_2.5fr_1.2fr_56px] items-center border-b border-gray-200 bg-gray-50 px-4 h-10">
        <div className="text-xs font-semibold uppercase tracking-wider text-gray-400">
          Product name
        </div>
        <div className="text-xs font-semibold uppercase tracking-wider text-gray-400">
          Categories
        </div>
        <div className="text-xs font-semibold uppercase tracking-wider text-gray-400">
          Added on
        </div>
        <div />
      </div>
      {content}
    </div>
  );

  if (isLoading) {
    return tableShell(<TableSkeleton />);
  }

  if (isError) {
    return tableShell(
      <ErrorMessage message="Failed to load products" onRetry={onRetry} />,
    );
  }

  if (products.length === 0) {
    return tableShell(
      <div className="py-16 text-center">
        {showClearFilters ? (
          <>
            <EmptySearchIcon />
            <p className="mt-3 text-sm font-medium text-gray-900">
              No products match your filters
            </p>
            <p className="mt-1 text-xs text-gray-400">
              Try adjusting your search or category selection
            </p>
            {onClearFilters && (
              <button
                type="button"
                onClick={onClearFilters}
                className="mt-4 inline-flex h-[34px] items-center gap-1.5 rounded-md border border-gray-200 bg-white px-3 text-sm font-medium text-gray-700 transition-colors duration-150 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1"
              >
                Clear filters
              </button>
            )}
          </>
        ) : (
          <>
            <EmptyBoxIcon />
            <p className="mt-3 text-sm font-medium text-gray-900">No products yet</p>
            <p className="mt-1 text-xs text-gray-400">
              Add your first product to get started
            </p>
            <Link
              to="/products/add"
              className="mt-4 inline-flex h-[34px] items-center gap-1.5 rounded-md bg-indigo-600 px-4 text-sm font-medium text-white transition-colors duration-150 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1"
            >
              <PlusIcon className="h-3.5 w-3.5 stroke-2" />
              Add product
            </Link>
          </>
        )}
        <span className="sr-only">{emptyMessage}</span>
      </div>,
    );
  }

  return tableShell(
    <>
      {products.map((product) => (
        <ProductRow
          key={product._id}
          product={product}
          isConfirmOpen={confirmProductId === product._id}
          onOpenConfirm={onOpenConfirm}
          onCloseConfirm={onCloseConfirm}
          onDelete={onDelete}
        />
      ))}
    </>,
  );
}
