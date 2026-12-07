import { useEffect, useMemo, useState } from 'react';
import PulseLoader from 'react-spinners/PulseLoader';
import axiosInstance from '@/axios';
import TableListNotes from '@/components/TableListNotes';
import type { Note, Tag } from '@/types';

export default function NotesView() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [loading, setLoading] = useState(true);

  const [statusFilter, setStatusFilter] = useState('all');
  const [tagFilter, setTagFilter] = useState('all');

  useEffect(() => {
    const load = async () => {
      try {
        const [notesResponse, tagsResponse] = await Promise.all([
          axiosInstance.get('/notes'),
          axiosInstance.get('/tags')
        ]);

        setNotes(
          Array.isArray(notesResponse.data) ? notesResponse.data : notesResponse.data.notes || []
        );
        setTags(
          Array.isArray(tagsResponse.data) ? tagsResponse.data : tagsResponse.data.tags || []
        );
      } catch (error) {
        console.error('Error fetching notes:', error);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const filteredNotes = useMemo(() => {
    let result = notes;

    if (statusFilter === 'active') {
      result = result.filter((note) => !note.archived);
    } else if (statusFilter === 'archived') {
      result = result.filter((note) => note.archived);
    }

    if (tagFilter !== 'all') {
      const tagId = Number(tagFilter);
      result = result.filter((note) => (note.tagIds || []).includes(tagId));
    }

    return result;
  }, [notes, statusFilter, tagFilter]);

  return (
    <section className="bg-blue-50 px-4 py-10 min-h-screen">
      <div className="container m-auto max-w-4xl">
        <h2 className="text-3xl font-bold text-green-500 mb-6 text-center">
          My Notes Workspace
        </h2>

        <div className="mb-6 flex flex-col md:flex-row md:justify-end items-center gap-4">
          <div className="flex items-center gap-2">
            <label htmlFor="filter" className="font-semibold text-gray-700">
              Filter by Status:
            </label>
            <select
              id="filter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border rounded px-3 py-1.5 bg-white text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-green-400"
            >
              <option value="all">All Notes</option>
              <option value="active">Active</option>
              <option value="archived">Archived</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="tag-filter" className="font-semibold text-gray-700">
              Filter by Tag:
            </label>
            <select
              id="tag-filter"
              value={tagFilter}
              onChange={(e) => setTagFilter(e.target.value)}
              className="border rounded px-3 py-1.5 bg-white text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-green-400"
            >
              <option value="all">All Notes</option>
              {tags.map((tag) => (
                <option key={tag.id} value={tag.id}>
                  {tag.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {loading ? (
          <div className="text-center text-gray-500 py-12">
            <PulseLoader color="#22c55e" />
          </div>
        ) : filteredNotes.length === 0 ? (
          <div className="text-center bg-white p-8 rounded-xl shadow-md text-gray-500 italic">
            No notes found matching this criteria.
          </div>
        ) : (
          <TableListNotes notes={filteredNotes} />
        )}
      </div>
    </section>
  );
}
