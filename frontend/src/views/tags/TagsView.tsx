import { useEffect, useState } from 'react';
import PulseLoader from 'react-spinners/PulseLoader';
import axiosInstance from '@/axios';
import TableListTags from '@/components/TableListTags';
import type { Tag } from '@/types';

export default function TagsView() {
  const [tags, setTags] = useState<Tag[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await axiosInstance.get('/tags');
        setTags(Array.isArray(response.data) ? response.data : response.data.tags || []);
      } catch (error) {
        console.error('Error fetching tags:', error);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <section className="bg-blue-50 px-4 py-10 min-h-screen">
      <div className="container m-auto max-w-4xl">
        <h2 className="text-3xl font-bold text-green-500 mb-6 text-center">
          My Tags Workspace
        </h2>

        {loading ? (
          <div className="text-center text-gray-500 py-12">
            <PulseLoader color="#22c55e" />
          </div>
        ) : tags.length === 0 ? (
          <div className="text-center bg-white p-8 rounded-xl shadow-md text-gray-500 italic">
            No tags found.
          </div>
        ) : (
          <TableListTags tags={tags} />
        )}
      </div>
    </section>
  );
}
