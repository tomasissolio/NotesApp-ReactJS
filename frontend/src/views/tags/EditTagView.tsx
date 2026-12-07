import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import axiosInstance from '@/axios';

export default function EditTagView() {
  const { id: tagId } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await axiosInstance.get(`/tags/${tagId}`);
        setName(response.data.name);
      } catch (error) {
        console.error('Error al obtener la etiqueta:', error);
        toast.error('No se pudo cargar la etiqueta o no existe.');
        navigate('/');
      } finally {
        setCargando(false);
      }
    };
    load();
  }, [tagId, navigate]);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      toast('El nombre es obligatorio.', { icon: '⚠️' });
      return;
    }

    try {
      await axiosInstance.patch(`/tags/${tagId}`, { name });
      toast.success('Etiqueta actualizada con éxito.');
      navigate('/');
    } catch (error) {
      console.error('Error al actualizar la etiqueta:', error);
      toast.error('Ocurrió un error al intentar guardar los cambios.');
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Edit Tag</h2>

      {cargando ? (
        <div className="text-center py-4 text-gray-600">Cargando datos de la etiqueta...</div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-gray-700 font-bold mb-2">
              Name
            </label>
            <input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              type="text"
              maxLength={85}
              placeholder="Enter tag name..."
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="flex justify-end space-x-3 pt-2">
            <button
              type="button"
              onClick={() => navigate(`/tags/${tagId}`)}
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
