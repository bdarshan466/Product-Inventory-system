import { TrashIcon } from '@heroicons/react/24/outline';
import { useState } from 'react';
import type { Product } from '@/types';
import CategoryTag from '@/components/common/CategoryTag';
import DeleteConfirm from './DeleteConfirm';

interface ProductRowProps {
  product: Product;
  isConfirmOpen: boolean;
  onOpenConfirm: (productId: string) => void;
  onCloseConfirm: () => void;
  onDelete: (productId: string) => Promise<void>;
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export default function ProductRow({
  product,
  isConfirmOpen,
  onOpenConfirm,
  onCloseConfirm,
  onDelete,
}: ProductRowProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleConfirm = async () => {
    setIsDeleting(true);
    try {
      await onDelete(product._id);
      onCloseConfirm();
    } finally {
      setIsDeleting(false);
    }
  };

  if (isConfirmOpen) {
    return (
      <div className="grid grid-cols-[2fr_2.5fr_1.2fr_56px] border-b border-gray-100 last:border-b-0">
        <DeleteConfirm
          onConfirm={handleConfirm}
          onCancel={onCloseConfirm}
          isDeleting={isDeleting}
        />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-[2fr_2.5fr_1.2fr_56px] items-center border-b border-gray-100 px-4 transition-colors duration-100 last:border-b-0 hover:bg-gray-50/70 min-h-[56px]">
      <div>
        <p className="text-sm font-medium leading-snug text-gray-900">
          {product.name}
        </p>
        <p className="mt-0.5 text-xs text-gray-400">
          {product.quantity} {product.quantity === 1 ? 'unit' : 'units'}
        </p>
      </div>
      <CategoryTag categories={product.categories} />
      <p className="text-xs text-gray-500">{formatDate(product.createdAt)}</p>
      <button
        type="button"
        onClick={() => onOpenConfirm(product._id)}
        className="rounded-md p-1.5 text-gray-400 transition-colors duration-150 hover:bg-red-50 hover:text-red-500"
        aria-label={`Delete ${product.name}`}
      >
        <TrashIcon className="h-4 w-4" />
      </button>
    </div>
  );
}
