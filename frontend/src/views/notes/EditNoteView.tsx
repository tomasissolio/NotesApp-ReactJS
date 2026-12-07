import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import axiosInstance from '@/axios';
import TagsCheckboxTable from '@/components/TagsCheckboxTable';
import type { Tag } from '@/types';

export default function EditNoteView() {
  const { id: noteId } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({ title: '', body: '' });
  const [allTags, setAllTags] = useState<Tag[]>([]);
  const [selectedTagIds, setSelectedTagIds] = useState<number[]>([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [noteResponse, tagsResponse] = await Promise.all([
          axiosInstance.get(`/notes/${noteId}`),
          axiosInstance.get('/tags')
        ]);

        setForm({
          title: noteResponse.data.title,
          body: noteResponse.data.body || ''
        });
        setSelectedTagIds(noteResponse.data.tagIds || []);
        setAllTags(
          Array.isArray(tagsResponse.data) ? tagsResponse.data : tagsResponse.data.tags || []
        );
      } catch (error) {
        console.error('Error al obtener la nota:', error);
        toast.error('No se pudo cargar la nota o no existe.');
        navigate('/');
      } finally {
        setCargando(false);
      }
    };
    load();
  }, [noteId, navigate]);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!form.title.trim()) {
      toast('El título es obligatorio.', { icon: '⚠️' });
      return;
    }

    try {
      const updatedNote = {
        title: form.title,
        body: form.body || null,
        tagIds: selectedTagIds
      };

      await axiosInstance.patch(`/notes/${noteId}`, updatedNote);

      toast.success('Nota actualizada con éxito.');
      navigate('/');
    } catch (error) {
      console.error('Error al actualizar la nota:', error);
      toast.error('Ocurrió un error al intentar guardar los cambios.');
    }
  };

  return (
    <div className="max-w-5xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Edit Note</h2>

      {cargando ? (
        <div className="text-center py-4 text-gray-600">Cargando datos de la nota...</div>
      ) : (
        <form onSubmit={onSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label htmlFor="title" className="block text-gray-700 font-bold mb-2">
                  Title
                </label>
                <input
                  id="title"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  type="text"
                  maxLength={100}
                  placeholder="Enter note title..."
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label htmlFor="body" className="block text-gray-700 font-bold mb-2">
                  Body / Description
                </label>
                <textarea
                  id="body"
                  value={form.body}
                  onChange={(e) => setForm({ ...form, body: e.target.value })}
                  rows={5}
                  maxLength={600}
                  placeholder="Enter note content..."
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                ></textarea>
              </div>
            </div>

            <div>
              <label className="block text-gray-700 font-bold mb-2">Tags</label>
              <TagsCheckboxTable
                tags={allTags}
                selectedTagIds={selectedTagIds}
                onChange={setSelectedTagIds}
              />
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-6">
            <button
              type="button"
              onClick={() => navigate(`/notes/${noteId}`)}
              className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Save Changes
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
