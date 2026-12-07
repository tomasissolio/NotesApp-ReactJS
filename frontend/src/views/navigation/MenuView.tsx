import { useNavigate } from 'react-router-dom';

const options = [
  { label: 'Create note', to: '/notes/add' },
  { label: 'See all notes', to: '/notes' },
  { label: 'Create tag', to: '/tags/add' },
  { label: 'See all tags', to: '/tags' }
];

export default function MenuView() {
  const navigate = useNavigate();

  return (
    <section className="bg-green-50 min-h-screen">
      <div className="container m-auto max-w-2xl py-24">
        <div className="bg-white px-6 py-8 shadow-md rounded-md border m-4 md:m-0">
          <h1 className="text-4xl text-center font-bold mb-4">Notes app</h1>
          <p className="text-center text-gray-600 mb-8 text-lg">Select an option</p>

          {options.map((opt) => (
            <div className="mb-2" key={opt.to}>
              <button
                className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-full w-full"
                onClick={() => navigate(opt.to)}
              >
                {opt.label}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
