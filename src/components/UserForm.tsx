import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';

interface UserFormData {
  name: string;
  email: string;
  phone: string;
}

interface UserFormProps {
  initialData?: UserFormData | null;
  onSubmit: (data: UserFormData) => void;
  onCancel: () => void;
  title: string;
}

export const UserForm: React.FC<UserFormProps> = ({ initialData, onSubmit, onCancel, title }) => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<UserFormData>({
    defaultValues: {
      name: '',
      email: '',
      phone: ''
    }
  });

 
  useEffect(() => {
    if (initialData) {
      reset(initialData);
    } else {
      reset({ name: '', email: '', phone: '' });
    }
  }, [initialData, reset]);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-6 rounded-lg max-w-md w-full shadow-xl">
        <h3 className="text-lg font-bold text-gray-900 mb-4">{title}</h3>

        
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
          <input
            {...register('name', { required: 'Name is required' })}
            className="w-full border p-2 rounded-md text-sm"
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
        </div>

        
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            type="email"
            {...register('email', { 
              required: 'Email is required',
              pattern: { value: /^\S+@\S+$/i, message: 'Invalid email format' }
            })}
            className="w-full border p-2 rounded-md text-sm"
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>

        
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
          <input
            {...register('phone', { required: 'Phone number is required' })}
            className="w-full border p-2 rounded-md text-sm"
          />
          {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
        </div>

      
        <div className="flex justify-end space-x-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 border rounded-md hover:bg-gray-50 text-sm"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 text-sm"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserForm;