import { createContext, useContext } from 'react';
import type { Sweet } from '../types';

export type FavouritesAction =
  | { type: 'ADD_FAVOURITE'; sweet: Sweet }
  | { type: 'REMOVE_FAVOURITE'; id: string };

export interface FavouritesContextValue {
  favourites: Sweet[];
  dispatch: React.Dispatch<FavouritesAction>;
}

export const FavouritesContext = createContext<FavouritesContextValue | undefined>(undefined);

export function useFavourites() {
  const context = useContext(FavouritesContext);
  if (!context) {
    throw new Error('useFavourites must be used within a FavouritesProvider');
  }
  return context;
}
