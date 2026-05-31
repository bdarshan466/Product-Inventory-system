import { Link, Navigate, Route, Routes } from 'react-router-dom';
import { PlusIcon } from '@heroicons/react/24/outline';
import { useGetCategoriesQuery } from '@/services/rtk/categoryApi';
import ProductListPage from '@/pages/ProductListPage';
import AddProductPage from '@/pages/AddProductPage';

export default function App() {
  useGetCategoriesQuery();

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="flex h-14 items-center justify-between border-b border-gray-200 bg-white px-6 shadow-sm">
        <div className="flex items-center">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600">
            <svg
              className="h-4 w-4 stroke-2 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
              />
            </svg>
          </div>
          <span className="ml-2.5 text-[15px] font-semibold tracking-tight text-gray-900">
            Product Inventory System
          </span>
        </div>
        <Link
          to="/products/add"
          className="flex h-[34px] items-center gap-1.5 rounded-md bg-indigo-600 px-4 text-sm font-medium text-white transition-colors duration-150 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1 active:bg-indigo-800"
        >
          <PlusIcon className="h-3.5 w-3.5 stroke-2" />
          Add product
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/products" replace />} />
        <Route path="/products" element={<ProductListPage />} />
        <Route path="/products/add" element={<AddProductPage />} />
      </Routes>
    </div>
  );
}
