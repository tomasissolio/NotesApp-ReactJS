import { Outlet, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from '@/components/Navbar';

// Layout raíz: equivale al App.vue original (Navbar + RouterView)
export default function App() {
  const { pathname } = useLocation();
  const mostrarNavbar = pathname !== '/login';

  return (
    <>
      {mostrarNavbar && <Navbar />}
      <Outlet />
      <Toaster position="top-right" />
    </>
  );
}
