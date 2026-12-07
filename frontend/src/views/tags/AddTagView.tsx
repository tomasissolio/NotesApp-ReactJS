import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import axiosInstance from '@/axios';

const schema = yup.object({
  name: yup.string().required('Name is required').max(85, 'Max 85 characters')
});

type FormValues = yup.InferType<typeof schema>;

export default function AddTagView() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<FormValues>({ resolver: yupResolver(schema) });

  const onSubmit = handleSubmit(async (values) => {
    try {
      await axiosInstance.post('/tags', { name: values.name });
      toast.success('Tag created successfully.');
      navigate('/tags');
    } catch (error) {
      toast.error('Could not create the tag.');
      console.error('Error creating tag:', error);
    }
  });

  return (
    <section className="bg-green-50 min-h-screen py-12">
      <div className="container m-auto max-w-2xl px-4">
        <div className="bg-white px-6 py-8 shadow-md rounded-md border m-4 md:m-0">
          <form onSubmit={onSubmit}>
            <h2 className="text-3xl text-center font-semibold mb-6 text-gray-800">
              Create New Tag
            </h2>

            <div className="mb-4">
              <label className="block font-bold mb-1 text-gray-700">Name</label>
              <input
                {...register('name')}
                type="text"
                placeholder="Enter tag name..."
                className="border rounded w-full py-2 px-3 focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              <span className="text-sm text-red-500 block mt-1">{errors.name?.message}</span>
            </div>

            <div>
              <button
                type="submit"
                className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-full w-full transition-colors duration-200"
              >
                Create Tag
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
