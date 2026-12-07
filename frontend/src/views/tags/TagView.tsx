import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import PulseLoader from 'react-spinners/PulseLoader';
import axiosInstance from '@/axios';
import type { Tag } from '@/types';

export default function TagView() {
  const { id: tagId } = useParams();
  const navigate = useNavigate();

  const [tag, setTag] = useState<Tag | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTagDetails = async () => {
      try {
        const response = await axiosInstance.get(`/tags/${tagId}`);
        setTag(response.data.tag || response.data);
      } catch (error) {
        console.error('Error fetching tag details:', error);
        toast.error('Could not load the tag details.');
      } finally {
        setLoading(false);
      }
    };
    fetchTagDetails();
  }, [tagId]);

  const deleteTag = async () => {
    try {
      const confirmation = window.confirm('Are you sure you want to permanently delete this tag?');
      if (confirmation) {
        await axiosInstance.delete(`/tags/${tagId}`);
        toast.success('Tag permanently deleted.');
        navigate('/tags');
      }
    } catch (error) {
      console.error('Error deleting tag:', error);
      toast.error('Could not delete the tag.');
    }
  };

  if (loading || !tag) {
    return (
      <div className="text-center text-gray-500 py-12">
        <PulseLoader color="#22c55e" />
      </div>
    );
  }

  return (
    <section className="bg-green-50 min-h-screen py-6 px-4">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="bg-white p-8 rounded-lg shadow-md border border-gray-100">
          <div className="flex justify-between items-start mb-6 border-b pb-4">
            <h2 className="text-3xl font-bold text-gray-800 break-words max-w-[70%]">
              {tag.name}
            </h2>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
          <h3 className="text-xl font-bold mb-4 text-gray-800">Actions</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              to={`/tags/edit/${tag.id}`}
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2.5 px-4 rounded-full text-center transition-colors shadow-sm"
            >
              Edit Tag
            </Link>

            <button
              onClick={deleteTag}
              className="bg-red-500 hover:bg-red-600 text-white font-bold py-2.5 px-4 rounded-full text-center transition-colors shadow-sm"
            >
              Delete Tag
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
