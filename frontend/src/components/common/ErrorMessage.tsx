interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

export default function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div className="py-12 text-center">
      <p className="text-sm font-medium text-red-600">{message}</p>
      <p className="mt-1 text-xs text-gray-400">Check your connection and try again</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mx-auto mt-3 inline-flex h-[34px] items-center gap-1.5 rounded-md border border-gray-200 bg-white px-3 text-sm font-medium text-gray-700 transition-colors duration-150 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1"
        >
          Try again
        </button>
      )}
    </div>
  );
}
