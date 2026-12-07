import { useNavigate } from 'react-router-dom';
import type { Tag } from '@/types';

interface TableListTagsProps {
  tags: Tag[];
}

export default function TableListTags({ tags }: TableListTagsProps) {
  const navigate = useNavigate();

  return (
    <div className="overflow-x-auto bg-white rounded-xl shadow-md border border-gray-100">
      <table className="table-auto w-full text-left">
        <thead className="bg-green-500 text-white text-sm uppercase tracking-wider">
          <tr>
            <th className="px-6 py-3.5">Name</th>
          </tr>
        </thead>
        <tbody>
          {tags.map((tag) => (
            <tr
              key={tag.id}
              onClick={() => navigate(`/tags/${tag.id}`)}
              className="cursor-pointer hover:bg-green-50/50 text-gray-700 border-t border-gray-200 transition-colors duration-150"
            >
              <td className="px-6 py-4 font-semibold text-gray-900">{tag.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
