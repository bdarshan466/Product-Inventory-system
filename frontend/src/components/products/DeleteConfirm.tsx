import { SpinnerIcon } from '@/components/common/Spinner';

interface DeleteConfirmProps {
  onConfirm: () => void;
  onCancel: () => void;
  isDeleting: boolean;
}

export default function DeleteConfirm({
  onConfirm,
  onCancel,
  isDeleting,
}: DeleteConfirmProps) {
  return (
    <div className="col-span-4 flex items-center justify-between border-l-4 border-red-500 bg-red-50 px-4 py-3">
      <div>
        <p className="text-sm font-medium text-gray-900">Delete this product?</p>
        <p className="mt-0.5 text-xs text-gray-500">This action cannot be undone.</p>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onCancel}
          disabled={isDeleting}
          className="flex h-7 items-center rounded-md border border-gray-200 bg-white px-3 text-xs font-medium text-gray-700 transition-colors duration-150 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={onConfirm}
          disabled={isDeleting}
          className="flex h-7 items-center gap-1.5 rounded-md bg-red-600 px-3 text-xs font-medium text-white transition-colors duration-150 hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isDeleting ? (
            <>
              <SpinnerIcon className="h-3.5 w-3.5 animate-spin" />
              Deleting…
            </>
          ) : (
            'Delete'
          )}
        </button>
      </div>
    </div>
  );
}
