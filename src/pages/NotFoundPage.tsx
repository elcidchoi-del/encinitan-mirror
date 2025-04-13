import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-encinitan-tan">
      <div className="text-center p-8 max-w-2xl">
        <h1 className="text-4xl md:text-5xl font-maison-extended mb-6">
          404 - Page Not Found
        </h1>
        <p className="text-lg mb-8">
          The wave you're looking for seems to have drifted away. Let's get you back to shore.
        </p>
        <Button href="/" variant="primary">
          RETURN HOME
        </Button>
        <div className="mt-8">
          <Link to="/rooms-suites" className="text-encinitan-rust hover:underline mr-6">
            Explore Rooms
          </Link>
          <Link to="/gallery" className="text-encinitan-rust hover:underline">
            View Gallery
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
