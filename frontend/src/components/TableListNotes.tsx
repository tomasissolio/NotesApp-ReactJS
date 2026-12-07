import { useNavigate } from 'react-router-dom';
import type { Note } from '@/types';

interface TableListNotesProps {
  notes: Note[];
}

const truncateBody = (text: string | null) => {
  if (!text) return '';
  return text.length > 70 ? text.substring(0, 70) + '...' : text;
};

export default function TableListNotes({ notes }: TableListNotesProps) {
  const navigate = useNavigate();

  return (
    <div className="overflow-x-auto bg-white rounded-xl shadow-md border border-gray-100">
      <table className="table-auto w-full text-left">
        <thead className="bg-green-500 text-white text-sm uppercase tracking-wider">
          <tr>
            <th className="px-6 py-3.5">Title</th>
            <th className="px-6 py-3.5">Content Preview</th>
            <th className="px-6 py-3.5 text-center">Status</th>
          </tr>
        </thead>
        <tbody>
          {notes.map((note) => (
            <tr
              key={note.id}
              onClick={() => navigate(`/notes/${note.id}`)}
              className="cursor-pointer hover:bg-green-50/50 text-gray-700 border-t border-gray-200 transition-colors duration-150"
            >
              <td className="px-6 py-4 font-semibold text-gray-900">{note.title}</td>
              <td className="px-6 py-4 text-gray-500 text-sm">
                {truncateBody(note.body) || 'No content'}
              </td>
              <td className="px-6 py-4 text-center">
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-medium uppercase tracking-wide ${
                    note.archived
                      ? 'bg-amber-100 text-amber-800 border border-amber-200'
                      : 'bg-green-100 text-green-800 border border-green-200'
                  }`}
                >
                  {note.archived ? 'Archived' : 'Active'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
