import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Sweet } from '../types';
import { useAuth } from '../contexts/AuthContext';

interface SweetCardProps {
  sweet: Sweet;
  onPurchase: (id: string, quantity: number) => void;
}

export function SweetCard({ sweet, onPurchase }: SweetCardProps) {
  const [purchaseQuantity, setPurchaseQuantity] = useState(1);
  const { isAdmin } = useAuth();

  const handlePurchase = () => {
    if (purchaseQuantity > 0 && purchaseQuantity <= sweet.quantity) {
      onPurchase(sweet.id, purchaseQuantity);
      setPurchaseQuantity(1);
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
      </div>
      
      <div className="p-5 space-y-3">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{sweet.name}</h3>
          <p className="text-2xl font-bold text-primary-600">${Number(sweet.price).toFixed(2)}</p>
        </div>
        
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>Stock: {sweet.quantity}</span>
          {isAdmin && (
            <Link
              to={`/sweets/${sweet.id}/edit`}
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              Edit
            </Link>
          )}
        </div>

        {!isAdmin && sweet.quantity > 0 && (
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
              className="w-full bg-primary-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-primary-700 transition-colors"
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