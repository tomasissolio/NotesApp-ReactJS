import { useMatches } from 'react-router-dom';
import logo from '@/assets/img/logo.png';
import ButtonBack from '@/components/ButtonBack';

interface BackConfig {
  to: string;
  label: string;
}

const getBackConfig = (name: string | undefined, id?: string): BackConfig => {
  switch (name) {
    case 'add-note':
    case 'notes':
      return { to: '/', label: 'Back to Main menu' };
    case 'note':
      return { to: '/notes', label: 'Back to Notes list' };
    case 'edit-note':
      return { to: id ? `/notes/${id}` : '/notes', label: 'Back to Note details' };
    case 'add-tag':
    case 'tags':
      return { to: '/', label: 'Back to Main menu' };
    case 'tag':
      return { to: '/tags', label: 'Back to Tags list' };
    case 'edit-tag':
      return { to: id ? `/tags/${id}` : '/tags', label: 'Back to Tag details' };
    default:
      return { to: '/', label: 'Back' };
  }
};

export default function Navbar() {
  // La última coincidencia es la ruta hoja activa (equivale a route.name en Vue Router)
  const matches = useMatches();
  const current = matches[matches.length - 1];
  const name = (current?.handle as { name?: string } | undefined)?.name;
  const id = current?.params?.id;

  const showBack = name !== 'menu';
  const { to, label } = getBackConfig(name, id);

  return (
    <nav className="bg-green-700 border-b border-green-500 w-full">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">
          <div>{showBack && <ButtonBack to={to} label={label} />}</div>

          <div className="flex items-center">
            <img className="h-10 w-auto" src={logo} alt="Notes app" />
            <span className="hidden md:block text-white text-2xl font-bold ml-2">
              Notes app
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
}
