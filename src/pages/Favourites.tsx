import { Link } from 'react-router-dom';
import { SweetCard } from '../components/SweetCard';
import { useFavourites } from '../contexts/favouritesState';

export function Favourites() {
  const { favourites } = useFavourites();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Favourite Sweets</h1>
      {favourites.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p className="text-lg">No favourites saved yet.</p>
          <Link to="/" className="text-primary-600 hover:underline">Browse sweets</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {favourites.map((sweet) => (
            <SweetCard key={sweet.id} sweet={sweet} />
          ))}
        </div>
      )}
    </div>
  );
}
