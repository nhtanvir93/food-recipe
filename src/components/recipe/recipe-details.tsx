import { useContext, useMemo } from "react";
import type { Recipe } from "../../types/recipe";
import { FavoriteContext } from "../../providers/favorite-provider";

interface Props {
  recipe: Recipe;
}

const RecipeDetails = ({ recipe }: Props) => {
  const context = useContext(FavoriteContext);

  if (!context) {
    throw new Error(
      "RecipeDetails must be used within a FavoriteContextProvider",
    );
  }

  const { favorites, addToFavorites, removeFromFavorites } = context;

  const added = useMemo(
    () => favorites.find((favorite) => favorite.id === recipe.id) !== undefined,
    [favorites, recipe.id],
  );

  const handleToggleClick = () => {
    if (added) removeFromFavorites(recipe.id);
    else addToFavorites(recipe);
  };

  return (
    <div className="details-container">
      <img className="details__img" src={recipe.image} />
      <div className="details">
        <h2 className="details__secondary-heading">{recipe.cuisine}</h2>
        <h3 className="details__heading">{recipe.name}</h3>
        <button className="details__btn" onClick={handleToggleClick}>
          {added ? "Remove from Favorites" : "Add to Favorites"}
        </button>
        <div className="details__desc">
          <h3 className="text-lg font-bold mb-2">Instructions</h3>
          <ol className="list-decimal ml-5">
            {recipe.instructions.map((instruction, idx) => (
              <li key={`instruction-${idx}`} className="mb-4">
                {instruction}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetails;
