import { Link } from 'react-router-dom';

interface ButtonBackProps {
  to?: string;
  label?: string;
}

export default function ButtonBack({ to = '/', label = 'Back' }: ButtonBackProps) {
  return (
    <section>
      <div className="container m-auto py-6 px-6 max-w-3xl">
        <Link
          to={to}
          className="text-blue-700 bg-blue-100 hover:bg-blue-200 rounded-md px-3 py-2 text-sm font-medium transition-colors"
        >
          {label}
        </Link>
      </div>
    </section>
  );
}
