import { useContext } from "react";
import { FavoriteContext } from "../../providers/favorite-provider";
import RecipeList from "../../components/recipe/recipe-list";
import ErrorMsg from "../../components/error";

const FavoriteRecipeList = () => {
  const context = useContext(FavoriteContext);

  if (!context) {
    throw new Error(
      "FavoriteRecipes must be used within a FavoriteContextProvider"
    );
  }

  const { favorites } = context;

  return (
    <div>
      <h3 className="page__header">Favorites</h3>
      {favorites.length === 0 && (
        <ErrorMsg errorMsg="Sorry, no favorite recipe found for display" />
      )}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-4 sm:grid-cols-2">
        <RecipeList recipes={favorites} />
      </div>
    </div>
  );
};

export default FavoriteRecipeList;
