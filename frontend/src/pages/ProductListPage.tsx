import { useCallback, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  useDeleteProductMutation,
  useGetProductsQuery,
} from '@/services/rtk/productApi';
import { useDebounce } from '@/hooks/useDebounce';
import type { RtkQueryError, ToastMessage } from '@/types';
import SearchInput from '@/components/filters/SearchInput';
import CategoryFilter from '@/components/filters/CategoryFilter';
import ProductTable from '@/components/products/ProductTable';
import Pagination from '@/components/common/Pagination';
import Toast from '@/components/common/Toast';

const DEFAULT_LIMIT = 10;

export default function ProductListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [confirmProductId, setConfirmProductId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const search = searchParams.get('search') ?? '';
  const categoriesParam = searchParams.get('categories') ?? '';
  const page = Number(searchParams.get('page') ?? '1') || 1;

  const selectedCategoryIds = useMemo(
    () => (categoriesParam ? categoriesParam.split(',').filter(Boolean) : []),
    [categoriesParam],
  );

  const debouncedSearch = useDebounce(search, 300);

  const { data, isLoading, isError, refetch } = useGetProductsQuery({
    search: debouncedSearch || undefined,
    categories: categoriesParam || undefined,
    page,
    limit: DEFAULT_LIMIT,
  });

  const [deleteProduct] = useDeleteProductMutation();

  const updateParams = useCallback(
    (updates: Record<string, string | null>) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        Object.entries(updates).forEach(([key, value]) => {
          if (value === null || value === '') {
            next.delete(key);
          } else {
            next.set(key, value);
          }
        });
        return next;
      });
    },
    [setSearchParams],
  );

  const addToast = useCallback((message: string, type: ToastMessage['type']) => {
    setToasts((prev) => [...prev, { id: Date.now(), message, type }]);
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const handleSearchChange = (value: string) => {
    updateParams({ search: value || null, page: '1' });
  };

  const handleCategoryChange = (ids: string[]) => {
    updateParams({
      categories: ids.length > 0 ? ids.join(',') : null,
      page: '1',
    });
  };

  const handlePageChange = (nextPage: number) => {
    updateParams({ page: String(nextPage) });
  };

  const handleClearFilters = () => {
    updateParams({ search: null, categories: null, page: '1' });
  };

  const handleDelete = async (productId: string) => {
    try {
      await deleteProduct(productId).unwrap();
      addToast('Product deleted', 'success');
    } catch (err) {
      const error = err as RtkQueryError;
      void error;
      addToast('Failed to delete product. Please try again.', 'error');
      throw err;
    }
  };

  const hasActiveFilters = Boolean(debouncedSearch || selectedCategoryIds.length > 0);
  const products = data?.data ?? [];
  const totalPages = data?.meta.totalPages ?? 0;
  const total = data?.meta.total ?? 0;

  const uniqueCategoryCount = useMemo(
    () =>
      new Set(
        (data?.data ?? []).flatMap((product) =>
          product.categories.map((category) => category._id),
        ),
      ).size,
    [data?.data],
  );

  const emptyMessage = hasActiveFilters
    ? 'No products match your search. Try adjusting the filters.'
    : 'No products found. Add your first product.';

  return (
    <main className="mx-auto max-w-6xl p-6">
      <Toast toasts={toasts} onDismiss={dismissToast} />

      <div className="mb-5">
        <h1 className="text-xl font-semibold tracking-tight text-gray-900">
          Product inventory
        </h1>
        <p className="mt-0.5 text-sm text-gray-500">
          Manage and track all your products in one place
        </p>
      </div>

      <div className="mb-5 grid grid-cols-3 gap-3">
        <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Total products
          </p>
          <p className="text-2xl font-semibold tracking-tight text-gray-900">
            {isLoading ? '—' : total}
          </p>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Categories
          </p>
          <p className="text-2xl font-semibold tracking-tight text-gray-900">
            {isLoading ? '—' : uniqueCategoryCount}
          </p>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Showing
          </p>
          <p className="text-2xl font-semibold tracking-tight text-gray-900">
            {isLoading ? (
              '—'
            ) : (
              <>
                {products.length}
                <span className="text-base font-normal text-gray-400"> of {total}</span>
              </>
            )}
          </p>
        </div>
      </div>

      <div className="mb-4 flex items-center gap-3">
        <SearchInput value={search} onChange={handleSearchChange} />
        <CategoryFilter
          selectedIds={selectedCategoryIds}
          onChange={handleCategoryChange}
        />
      </div>

      <ProductTable
        products={products}
        isLoading={isLoading}
        isError={isError}
        onRetry={refetch}
        confirmProductId={confirmProductId}
        onOpenConfirm={setConfirmProductId}
        onCloseConfirm={() => setConfirmProductId(null)}
        onDelete={handleDelete}
        emptyMessage={emptyMessage}
        showClearFilters={hasActiveFilters && products.length === 0}
        onClearFilters={handleClearFilters}
      />

      <Pagination
        page={page}
        totalPages={totalPages}
        total={total}
        limit={DEFAULT_LIMIT}
        onPageChange={handlePageChange}
      />
    </main>
  );
}
