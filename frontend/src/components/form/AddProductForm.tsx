import { ExclamationCircleIcon } from '@heroicons/react/24/outline';
import { useFormik } from 'formik';
import { toFormikValidationSchema } from 'zod-formik-adapter';
import { useNavigate } from 'react-router-dom';
import { createProductSchema } from '@/validators/product.validator';
import { useCreateProductMutation } from '@/services/rtk/productApi';
import type { RtkQueryError } from '@/types';
import { SpinnerIcon } from '@/components/common/Spinner';
import MultiCategorySelect from './MultiCategorySelect';

interface AddProductFormProps {
  onSuccess: (message: string) => void;
}

export default function AddProductForm({ onSuccess }: AddProductFormProps) {
  const navigate = useNavigate();
  const [createProduct] = useCreateProductMutation();

  const formik = useFormik({
    initialValues: {
      name: '',
      description: '',
      quantity: 0,
      categories: [] as string[],
    },
    validationSchema: toFormikValidationSchema(createProductSchema),
    validateOnBlur: true,
    validateOnChange: false,
    onSubmit: async (values, { setSubmitting, setFieldError, setStatus, resetForm }) => {
      try {
        await createProduct(values).unwrap();
        onSuccess('Product added successfully!');
        resetForm();
        window.setTimeout(() => {
          navigate('/products');
        }, 1500);
      } catch (err) {
        const error = err as RtkQueryError;
        const message = error?.data?.message ?? '';

        if (
          error?.status === 409 ||
          message.toLowerCase().includes('already exists')
        ) {
          setFieldError('name', 'A product with this name already exists');
        } else {
          setStatus({
            error: message || 'Something went wrong. Please try again.',
          });
        }
      } finally {
        setSubmitting(false);
      }
    },
  });

  const inputClass = (field: 'name' | 'description' | 'quantity') =>
    `w-full rounded-md border px-3 text-sm text-gray-900 transition-colors focus:outline-none focus:ring-2 ${
      formik.touched[field] && formik.errors[field]
        ? 'border-red-300 bg-red-50/30 focus:border-red-400 focus:ring-red-400'
        : 'border-gray-200 bg-white focus:border-indigo-500 focus:ring-indigo-500'
    }`;

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
      <form className="flex flex-col gap-5" onSubmit={formik.handleSubmit} noValidate>
        {formik.status?.error && (
          <div className="mb-1 flex items-start gap-3 rounded-md border border-red-200 bg-red-50 p-3.5 text-sm text-red-700">
            <ExclamationCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
            {formik.status.error}
          </div>
        )}

        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-sm font-medium text-gray-700">
            Product name
            <span className="ml-0.5 text-red-500">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className={`${inputClass('name')} h-10 placeholder:text-gray-400`}
            placeholder="Enter product name"
          />
          {formik.touched.name && formik.errors.name && (
            <p className="mt-0.5 flex items-center gap-1 text-xs text-red-600">
              <ExclamationCircleIcon className="h-3.5 w-3.5 shrink-0" />
              {formik.errors.name}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="description" className="text-sm font-medium text-gray-700">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            rows={4}
            value={formik.values.description}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className={`${inputClass('description')} min-h-[88px] resize-none py-2.5 placeholder:text-gray-400`}
            placeholder="Enter product description (optional)"
          />
          {formik.touched.description && formik.errors.description && (
            <p className="mt-0.5 flex items-center gap-1 text-xs text-red-600">
              <ExclamationCircleIcon className="h-3.5 w-3.5 shrink-0" />
              {formik.errors.description}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="quantity" className="text-sm font-medium text-gray-700">
            Quantity
            <span className="ml-0.5 text-red-500">*</span>
          </label>
          <input
            id="quantity"
            name="quantity"
            type="number"
            min={0}
            value={formik.values.quantity}
            onChange={(event) =>
              formik.setFieldValue('quantity', Number(event.target.value))
            }
            onBlur={formik.handleBlur}
            className={`${inputClass('quantity')} h-10`}
          />
          {formik.touched.quantity && formik.errors.quantity ? (
            <p className="mt-0.5 flex items-center gap-1 text-xs text-red-600">
              <ExclamationCircleIcon className="h-3.5 w-3.5 shrink-0" />
              {formik.errors.quantity}
            </p>
          ) : (
            <p className="text-xs text-gray-400">Enter 0 for out-of-stock items</p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="categories" className="text-sm font-medium text-gray-700">
            Categories
            <span className="ml-0.5 text-red-500">*</span>
          </label>
          <MultiCategorySelect
            value={formik.values.categories}
            onChange={(selectedIds) =>
              formik.setFieldValue('categories', selectedIds)
            }
            onBlur={() => formik.setFieldTouched('categories', true)}
            error={
              typeof formik.errors.categories === 'string'
                ? formik.errors.categories
                : undefined
            }
            touched={Boolean(formik.touched.categories)}
          />
          {formik.touched.categories && formik.errors.categories && (
            <p className="mt-0.5 flex items-center gap-1 text-xs text-red-600">
              <ExclamationCircleIcon className="h-3.5 w-3.5 shrink-0" />
              {formik.errors.categories as string}
            </p>
          )}
        </div>

        <div className="mt-2 flex justify-end border-t border-gray-100 pt-2">
          <button
            type="submit"
            disabled={formik.isSubmitting}
            className="flex h-9 items-center gap-1.5 rounded-md bg-indigo-600 px-5 text-sm font-medium text-white transition-colors duration-150 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1 active:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {formik.isSubmitting ? (
              <>
                <SpinnerIcon className="h-4 w-4 animate-spin" />
                Saving…
              </>
            ) : (
              'Add product'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
