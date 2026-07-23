'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

import { 
  useCreatePricingRule, 
  useDeletePricingRule,
  useUpdatePricingRule 
} from '../hooks/usePricingrule';

const pricingRuleSchema = z.object({
  price: z.number().min(1, 'Price must be greater than zero'),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().min(1, 'End date is required'),
  type: z.string().min(1, 'Rule type is required'),
  priority: z.number().min(0, 'Priority cannot be negative'),
  description: z.string().optional(),
});

type PricingRuleFormValues = z.infer<typeof pricingRuleSchema>;

interface PricingRuleFormProps {
  roomId: string;
  existingRule?: { id: string } & PricingRuleFormValues;
  onSuccessCallback?: () => void;
  onCancel?: () => void; // پراپ جدید برای بستن فرم
}

export const PricingRuleForm = ({ roomId, existingRule, onSuccessCallback, onCancel }: PricingRuleFormProps) => {
  const isEditMode = !!existingRule;

  const { mutate: createRule, isPending: isCreating } = useCreatePricingRule();
  const { mutate: updateRule, isPending: isUpdating } = useUpdatePricingRule();
  const { mutate: deleteRule, isPending: isDeleting } = useDeletePricingRule();

  const { register, handleSubmit, formState: { errors }, reset } = useForm<PricingRuleFormValues>({
    resolver: zodResolver(pricingRuleSchema),
    defaultValues: existingRule || {
      price: 0,
      startDate: '',
      endDate: '',
      type: 'SEASONAL', 
      priority: 1,
      description: '',
    },
  });

  const onSubmit = (data: PricingRuleFormValues) => {
    if (isEditMode && existingRule) {
      updateRule(
        { id: existingRule.id, data },
        { onSuccess: () => onSuccessCallback?.() }
      );
    } else {
      createRule(
        { roomId, data },
        { 
          onSuccess: () => {
            reset();
            onSuccessCallback?.();
          } 
        }
      );
    }
  };

  const handleDelete = () => {
    if (existingRule && window.confirm('Are you sure you want to delete this pricing rule?')) {
      deleteRule(existingRule.id, { onSuccess: () => onSuccessCallback?.() });
    }
  };

  const isWorking = isCreating || isUpdating || isDeleting;

  const inputStyles = "mt-1.5 block w-full rounded-lg border border-gray-200 bg-gray-50/50 px-3.5 py-2.5 text-sm text-slate-800 shadow-sm transition-all focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 hover:border-blue-300";
  const labelStyles = "block text-sm font-semibold text-slate-700";

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
        <div className="w-1.5 h-6 bg-blue-600 rounded-full"></div>
        <h3 className="text-xl font-bold text-slate-800">
          {isEditMode ? 'Edit Pricing Rule' : 'Add New Pricing Rule'}
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div>
          <label className={labelStyles}>Price</label>
          <input
            type="number"
            {...register('price', { valueAsNumber: true })}
            className={inputStyles}
            placeholder="0.00"
          />
          {errors.price && <span className="text-red-500 text-xs mt-1.5 block font-medium">{errors.price.message}</span>}
        </div>

        <div>
          <label className={labelStyles}>Rule Type</label>
          <select
            {...register('type')}
            className={inputStyles}
          >
            <option value="WEEKEND">Weekend</option>
            <option value="SEASONAL">Seasonal</option>
            <option value="HOLIDAY">Holiday</option>
            <option value="CUSTOM">Custom</option>
          </select>
          {errors.type && <span className="text-red-500 text-xs mt-1.5 block font-medium">{errors.type.message}</span>}
        </div>

        <div>
          <label className={labelStyles}>Start Date</label>
          <input
            type="date"
            {...register('startDate')}
            className={inputStyles}
          />
          {errors.startDate && <span className="text-red-500 text-xs mt-1.5 block font-medium">{errors.startDate.message}</span>}
        </div>

        <div>
          <label className={labelStyles}>End Date</label>
          <input
            type="date"
            {...register('endDate')}
            className={inputStyles}
          />
          {errors.endDate && <span className="text-red-500 text-xs mt-1.5 block font-medium">{errors.endDate.message}</span>}
        </div>

        <div className="md:col-span-2">
          <label className={labelStyles}>Priority</label>
          <input
            type="number"
            {...register('priority', { valueAsNumber: true })}
            className={inputStyles}
            placeholder="e.g., 1 (Higher priority)"
          />
          {errors.priority && <span className="text-red-500 text-xs mt-1.5 block font-medium">{errors.priority.message}</span>}
        </div>
      </div>

      <div className="mt-6">
        <label className={labelStyles}>Description <span className="text-gray-400 font-normal">(Optional)</span></label>
        <textarea
          {...register('description')}
          rows={3}
          className={`${inputStyles} resize-y`}
          placeholder="Add any internal notes..."
        />
        {errors.description && <span className="text-red-500 text-xs mt-1.5 block font-medium">{errors.description.message}</span>}
      </div>

      <div className="flex flex-wrap gap-3 pt-6 mt-6 border-t border-gray-100">
        <button
          type="submit"
          disabled={isWorking}
          className="flex-1 sm:flex-none bg-blue-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-all shadow-sm hover:shadow disabled:opacity-60 disabled:cursor-not-allowed flex justify-center items-center gap-2"
        >
          {isWorking ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing...
            </>
          ) : (
            isEditMode ? 'Update Rule' : 'Create Rule'
          )}
        </button>

        {/* دکمه انصراف و برگشت به لیست */}
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={isWorking}
            className="flex-1 sm:flex-none bg-white border border-gray-300 text-gray-700 px-6 py-2.5 rounded-lg font-medium hover:bg-gray-50 transition-colors disabled:opacity-60"
          >
            Cancel
          </button>
        )}

        {isEditMode && (
          <button
            type="button"
            onClick={handleDelete}
            disabled={isWorking}
            className="flex-1 sm:flex-none bg-red-50 text-red-600 px-6 py-2.5 rounded-lg font-medium hover:bg-red-100 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            Delete
          </button>
        )}
      </div>
    </form>
  );
};
