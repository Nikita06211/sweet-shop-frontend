import { useEffect, useReducer, type ReactNode } from 'react';
import type { Sweet } from '../types';
import { FavouritesContext, type FavouritesAction } from './favouritesState';

const STORAGE_KEY = 'favouriteSweets';

function loadFavourites(): Sweet[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = stored ? JSON.parse(stored) : [];
    return Array.isArray(parsed)
      ? parsed.filter((sweet): sweet is Sweet =>
          typeof sweet === 'object' && sweet !== null && typeof sweet.id === 'string' && typeof sweet.name === 'string')
      : [];
  } catch {
    return [];
  }
}

function favouritesReducer(state: Sweet[], action: FavouritesAction): Sweet[] {
  switch (action.type) {
    case 'ADD_FAVOURITE':
      return state.some((sweet) => sweet.id === action.sweet.id) ? state : [...state, action.sweet];
    case 'REMOVE_FAVOURITE':
      return state.filter((sweet) => sweet.id !== action.id);
  }
}

export function FavouritesProvider({ children }: { children: ReactNode }) {
  const [favourites, dispatch] = useReducer(favouritesReducer, [], loadFavourites);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favourites));
  }, [favourites]);

  return (
    <FavouritesContext.Provider value={{ favourites, dispatch }}>
      {children}
    </FavouritesContext.Provider>
  );
}

