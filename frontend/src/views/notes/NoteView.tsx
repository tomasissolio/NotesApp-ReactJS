import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import PulseLoader from 'react-spinners/PulseLoader';
import axiosInstance from '@/axios';
import type { Note } from '@/types';

export default function NoteView() {
  const { id: noteId } = useParams();
  const navigate = useNavigate();

  const [note, setNote] = useState<Note | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNoteDetails = async () => {
      try {
        const response = await axiosInstance.get(`/notes/${noteId}`);
        setNote(response.data.note || response.data);
      } catch (error) {
        console.error('Error fetching note details:', error);
        toast.error('Could not load the note details.');
      } finally {
        setLoading(false);
      }
    };
    fetchNoteDetails();
  }, [noteId]);

  const toggleArchiveStatus = async () => {
    if (!note) return;
    try {
      const archived = !note.archived;
      await axiosInstance.patch(`/notes/${noteId}`, { archived });
      setNote({ ...note, archived });
      toast.success(archived ? 'Note archived successfully.' : 'Note unarchived successfully.');
    } catch (error) {
      console.error('Error updating note status:', error);
      toast.error('Could not update note status.');
    }
  };

  const deleteNote = async () => {
    try {
      const confirmation = window.confirm('Are you sure you want to permanently delete this note?');
      if (confirmation) {
        await axiosInstance.delete(`/notes/${noteId}`);
        toast.success('Note permanently deleted.');
        navigate('/notes');
      }
    } catch (error) {
      console.error('Error deleting note:', error);
      toast.error('Could not delete the note.');
    }
  };

  if (loading || !note) {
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
              {note.title}
            </h2>
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${
                note.archived ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-800'
              }`}
            >
              {note.archived ? 'Archived' : 'Active'}
            </span>
          </div>

          <div className="text-gray-700 whitespace-pre-wrap leading-relaxed text-lg min-h-[150px]">
            {note.body || 'This note has no content.'}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
          <h3 className="text-xl font-bold mb-4 text-gray-800">Actions</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link
              to={`/notes/edit/${note.id}`}
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2.5 px-4 rounded-full text-center transition-colors shadow-sm"
            >
              Edit Note
            </Link>

            <button
              onClick={toggleArchiveStatus}
              className={`text-white font-bold py-2.5 px-4 rounded-full text-center transition-colors shadow-sm ${
                note.archived ? 'bg-amber-500 hover:bg-amber-600' : 'bg-gray-500 hover:bg-gray-600'
              }`}
            >
              {note.archived ? 'Unarchive Note' : 'Archive Note'}
            </button>

            <button
              onClick={deleteNote}
              className="bg-red-500 hover:bg-red-600 text-white font-bold py-2.5 px-4 rounded-full text-center transition-colors shadow-sm"
            >
              Delete Note
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
