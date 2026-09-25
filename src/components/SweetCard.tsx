import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Sweet } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { useFavourites } from '../contexts/favouritesState';

interface SweetCardProps {
  sweet: Sweet;
  onPurchase?: (id: string, quantity: number) => void;
  onDelete?: (id: string) => void;
}

export function SweetCard({ sweet, onPurchase, onDelete }: SweetCardProps) {
  const [purchaseQuantity, setPurchaseQuantity] = useState(1);
  const { isAdmin } = useAuth();
  const { favourites, dispatch } = useFavourites();
  const isFavourite = favourites.some((saved) => saved.id === sweet.id);

  const handlePurchase = () => {
    if (onPurchase && purchaseQuantity > 0 && purchaseQuantity <= sweet.quantity) {
      onPurchase(sweet.id, purchaseQuantity);
      setPurchaseQuantity(1);
    }
  };

  const handleDelete = () => {
    if (onDelete && window.confirm(`Are you sure you want to delete "${sweet.name}"? This action cannot be undone.`)) {
      onDelete(sweet.id);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
      <div className="aspect-square bg-gray-100 relative overflow-hidden">
        {sweet.imageUrl ? (
          <img
            src={sweet.imageUrl}
            alt={sweet.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
        <div className="absolute top-3 right-3">
          <span className="px-2 py-1 text-xs font-medium bg-white/90 backdrop-blur-sm text-gray-700 rounded-full">
            {sweet.category}
          </span>
        </div>
        <button
          type="button"
          aria-label={`${isFavourite ? 'Remove' : 'Add'} ${sweet.name} ${isFavourite ? 'from' : 'to'} favourites`}
          aria-pressed={isFavourite}
          onClick={(e) => {
            e.stopPropagation();
            dispatch(isFavourite
              ? { type: 'REMOVE_FAVOURITE', id: sweet.id }
              : { type: 'ADD_FAVOURITE', sweet });
          }}
          className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 text-red-600 font-medium shadow-sm hover:bg-white"
        >
          {isFavourite ? '♥ Saved' : '♡ Save'}
        </button>
      </div>
      
      <div className="p-5 space-y-3">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{sweet.name}</h3>
          <p className="text-2xl font-bold text-gray-900">${Number(sweet.price).toFixed(2)}</p>
        </div>
        
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>Stock: {sweet.quantity}</span>
        </div>

        {isAdmin && (
          <div className="space-y-2">
            <Link
              to={`/sweets/${sweet.id}/edit`}
              className="block w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors text-center text-sm"
            >
              Edit
            </Link>
            <button
              onClick={handleDelete}
              className="w-full bg-red-50 text-red-600 py-2 px-4 rounded-lg font-medium hover:bg-red-100 transition-colors text-sm border border-red-200"
            >
              Delete
            </button>
          </div>
        )}

        {!isAdmin && onPurchase && sweet.quantity > 0 && (
          <div className="space-y-2 pt-2">
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setPurchaseQuantity(Math.max(1, purchaseQuantity - 1))}
                className="w-8 h-8 rounded-lg border border-gray-300 hover:bg-gray-50 flex items-center justify-center"
              >
                -
              </button>
              <input
                type="number"
                min="1"
                max={sweet.quantity}
                value={purchaseQuantity}
                onChange={(e) => setPurchaseQuantity(Math.max(1, Math.min(sweet.quantity, parseInt(e.target.value) || 1)))}
                className="w-16 text-center border border-gray-300 rounded-lg py-1 text-sm"
              />
              <button
                onClick={() => setPurchaseQuantity(Math.min(sweet.quantity, purchaseQuantity + 1))}
                className="w-8 h-8 rounded-lg border border-gray-300 hover:bg-gray-50 flex items-center justify-center"
              >
                +
              </button>
            </div>
            <button
              onClick={handlePurchase}
              className="w-full bg-gray-900 text-white py-2 px-4 rounded-lg font-medium hover:bg-gray-800 transition-colors"
            >
              Purchase
            </button>
          </div>
        )}

        {sweet.quantity === 0 && (
          <div className="text-center py-2 text-sm text-gray-500">
            Out of stock
          </div>
        )}
      </div>
    </div>
  );
}