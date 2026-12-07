import type { Tag } from '@/types';

interface TagsCheckboxTableProps {
  tags: Tag[];
  selectedTagIds: number[];
  // Equivale a v-model:selectedTagIds (emit 'update:selectedTagIds')
  onChange: (value: number[]) => void;
}

export default function TagsCheckboxTable({
  tags,
  selectedTagIds,
  onChange
}: TagsCheckboxTableProps) {
  const toggleTag = (tagId: number, checked: boolean) => {
    const updated = checked
      ? [...selectedTagIds, tagId]
      : selectedTagIds.filter((id) => id !== tagId);
    onChange(updated);
  };

  return (
    <div className="overflow-x-auto bg-white rounded-xl shadow-md border border-gray-100">
      <table className="table-auto w-full text-left">
        <thead className="bg-green-500 text-white text-sm uppercase tracking-wider">
          <tr>
            <th className="px-6 py-3.5">Name</th>
            <th className="px-6 py-3.5 text-center">Assigned</th>
          </tr>
        </thead>
        <tbody>
          {tags.map((tag) => (
            <tr key={tag.id} className="text-gray-700 border-t border-gray-200">
              <td className="px-6 py-3 font-semibold text-gray-900">{tag.name}</td>
              <td className="px-6 py-3 text-center">
                <input
                  type="checkbox"
                  className="h-4 w-4 text-green-500 focus:ring-green-400 border-gray-300 rounded"
                  checked={selectedTagIds.includes(tag.id)}
                  onChange={(e) => toggleTag(tag.id, e.target.checked)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
