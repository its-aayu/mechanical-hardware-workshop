import { Link } from 'react-router-dom';
import { buttonClasses } from '@/components/common/Button';

export default function NotFoundPage() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="mb-3 text-7xl font-bold text-orange-600">
          404
        </h1>

        <h2 className="mb-3 text-2xl font-bold">
          Page Not Found
        </h2>

        <p className="mb-6 text-gray-600">
          Sorry, the page you're looking for doesn't exist or may have been
          moved.
        </p>

        <Link to="/" className={buttonClasses()}>
          Back to Home
        </Link>
      </div>
    </main>
  );
}