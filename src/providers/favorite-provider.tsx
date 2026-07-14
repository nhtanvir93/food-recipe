import { createContext, useState, type ReactNode } from "react";
import type { Recipe } from "../types/recipe";

interface Props {
  children: ReactNode;
}

interface FavoriteContextType {
  favorites: Recipe[];
  addToFavorites: (recipe: Recipe) => void;
  removeFromFavorites: (id: number) => void;
}

// eslint-disable-next-line react-refresh/only-export-components
export const FavoriteContext = createContext<FavoriteContextType | undefined>(
  undefined,
);

const FavoriteContextProvider = ({ children }: Props) => {
  const [favorites, setFavorites] = useState<Recipe[]>([]);

  const addToFavorites = (recipe: Recipe) => {
    setFavorites((prev: Recipe[]) => [...prev, recipe]);
  };

  const removeFromFavorites = (id: number) => {
    const newFavorites = favorites.filter((favorite) => favorite.id !== id);
    setFavorites(newFavorites);
  };

  return (
    <FavoriteContext value={{ favorites, addToFavorites, removeFromFavorites }}>
      {children}
    </FavoriteContext>
  );
};

export default FavoriteContextProvider;
