import { Link } from 'react-router-dom';

export default function NotFoundView() {
  return (
    <section className="text-center flex flex-col justify-center items-center h-96">
      <i className="pi pi-exclamation-triangle text-yellow-500 text-7xl mb-5"></i>
      <h1 className="text-6xl font-bold mb-4">404 Not Found</h1>
      <p className="text-xl mb-5">This page does not exist</p>
      <Link
        to="/"
        className="text-white bg-green-700 hover:bg-green-900 rounded-md px-3 py-2 mt-4"
      >
        Volver atrás
      </Link>
    </section>
  );
}
