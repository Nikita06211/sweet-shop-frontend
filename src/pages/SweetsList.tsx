import { useState, useEffect } from 'react';
import { apiService } from '../services/api';
import type { Sweet, SearchParams } from '../types';
import { SearchFilters } from '../components/SearchFilters.tsx';
import { SweetCard } from '../components/SweetCard.jsx';

export function SweetsList() {
  const [sweets, setSweets] = useState<Sweet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchParams, setSearchParams] = useState<SearchParams>({});

  useEffect(() => {
    loadSweets();
  }, [searchParams]);

  const loadSweets = async () => {
    try {
      setLoading(true);
      setError('');
      
      const hasSearchParams = Object.keys(searchParams).length > 0;
      const data = hasSearchParams
        ? await apiService.searchSweets(searchParams)
        : await apiService.getSweets();
      
      setSweets(data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to load sweets');
    } finally {
      setLoading(false);
    }
  };

  const handlePurchase = async (id: string, quantity: number) => {
    try {
      await apiService.purchaseSweet(id, quantity);
      loadSweets();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Purchase failed');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await apiService.deleteSweet(id);
      loadSweets();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to delete sweet');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-gray-500">Loading sweets...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Our Sweets</h1>
      </div>

      <SearchFilters
        searchParams={searchParams}
        onSearchChange={setSearchParams}
      />

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {sweets.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p className="text-lg">No sweets found</p>
          <p className="text-sm mt-2">Try adjusting your search filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sweets.map((sweet) => (
            <SweetCard
              key={sweet.id}
              sweet={sweet}
              onPurchase={handlePurchase}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}