import { Link } from 'react-router-dom';
import SEOHead from '../components/seo/SEOHead';

function NotFound() {
  return (
    <>
      <SEOHead title="Page Not Found" description="The page you are looking for does not exist." />
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <h1 className="text-8xl font-extrabold text-primary/20 mb-4">404</h1>
        <h2 className="text-2xl font-bold text-dark mb-4">Page Not Found</h2>
        <p className="text-gray-500 mb-8">The page you're looking for doesn't exist or has been moved.</p>
        <Link
          to="/"
          className="inline-block bg-primary hover:bg-primary-dark text-white font-medium px-6 py-3 rounded-xl transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </>
  );
}

export default NotFound;
