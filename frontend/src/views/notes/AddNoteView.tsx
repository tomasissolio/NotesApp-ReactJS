import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import axiosInstance from '@/axios';
import TagsCheckboxTable from '@/components/TagsCheckboxTable';
import type { Tag } from '@/types';

const schema = yup.object({
  title: yup.string().required('Title is required').max(100, 'Max 100 characters'),
  body: yup.string().optional().max(600, 'Max 600 characters')
});

type FormValues = yup.InferType<typeof schema>;

export default function AddNoteView() {
  const navigate = useNavigate();
  const [allTags, setAllTags] = useState<Tag[]>([]);
  const [selectedTagIds, setSelectedTagIds] = useState<number[]>([]);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<FormValues>({ resolver: yupResolver(schema) });

  useEffect(() => {
    const fetchTags = async () => {
      try {
        const response = await axiosInstance.get('/tags');
        setAllTags(Array.isArray(response.data) ? response.data : response.data.tags || []);
      } catch (error) {
        console.error('Error fetching tags:', error);
        toast.error('Could not load the available tags.');
      }
    };
    fetchTags();
  }, []);

  const onSubmit = handleSubmit(async (values) => {
    try {
      const newNote = {
        title: values.title,
        body: values.body || null,
        tagIds: selectedTagIds
      };

      await axiosInstance.post('/notes', newNote);
      toast.success('Note created successfully.');
      navigate('/notes');
    } catch (error) {
      toast.error('Could not create the note.');
      console.error('Error creating note:', error);
    }
  });

  return (
    <section className="bg-green-50 min-h-screen py-12">
      <div className="container m-auto max-w-5xl px-4">
        <div className="bg-white px-6 py-8 shadow-md rounded-md border m-4 md:m-0">
          <h2 className="text-3xl text-center font-semibold mb-6 text-gray-800">
            Create New Note
          </h2>

          <form onSubmit={onSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <div className="mb-4">
                  <label className="block font-bold mb-1 text-gray-700">Title</label>
                  <input
                    {...register('title')}
                    type="text"
                    placeholder="Enter note title..."
                    className="border rounded w-full py-2 px-3 focus:outline-none focus:ring-2 focus:ring-green-400"
                  />
                  <span className="text-sm text-red-500 block mt-1">
                    {errors.title?.message}
                  </span>
                </div>

                <div className="mb-4">
                  <label htmlFor="body" className="block font-bold mb-1 text-gray-700">
                    Body
                  </label>
                  <textarea
                    id="body"
                    {...register('body')}
                    className="border rounded w-full py-2 px-3 focus:outline-none focus:ring-2 focus:ring-green-400"
                    rows={6}
                    placeholder="Write your note content here..."
                  ></textarea>
                  <span className="text-sm text-red-500 block mt-1">
                    {errors.body?.message}
                  </span>
                </div>
              </div>

              <div>
                <label className="block font-bold mb-1 text-gray-700">Tags</label>
                <TagsCheckboxTable
                  tags={allTags}
                  selectedTagIds={selectedTagIds}
                  onChange={setSelectedTagIds}
                />
              </div>
            </div>

            <div className="mt-6">
              <button
                type="submit"
                className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-full w-full transition-colors duration-200"
              >
                Create Note
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
