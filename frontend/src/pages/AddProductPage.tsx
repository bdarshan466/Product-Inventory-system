import { ChevronLeftIcon } from '@heroicons/react/24/outline';
import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import type { ToastMessage } from '@/types';
import AddProductForm from '@/components/form/AddProductForm';
import Toast from '@/components/common/Toast';

export default function AddProductPage() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = useCallback((message: string) => {
    setToasts((prev) => [
      ...prev,
      { id: Date.now(), message, type: 'success' },
    ]);
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  return (
    <main className="mx-auto max-w-2xl p-6">
      <Toast toasts={toasts} onDismiss={dismissToast} />

      <Link
        to="/products"
        className="mb-5 inline-flex h-[34px] items-center gap-1.5 self-start rounded-md border border-gray-200 bg-white px-3 text-sm font-medium text-gray-700 transition-colors duration-150 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1"
      >
        <ChevronLeftIcon className="h-4 w-4" />
        Back to products
      </Link>

      <h1 className="mb-1 text-xl font-semibold tracking-tight text-gray-900">
        Add new product
      </h1>
      <p className="mb-6 text-sm text-gray-500">
        Fill in the details below to add a product to your inventory.
      </p>

      <AddProductForm onSuccess={addToast} />
    </main>
  );
}
