import { Link } from "react-router-dom";
import type { Recipe } from "../../types/recipe";

interface Props {
  recipe: Recipe;
}

const RecipeCard = ({ recipe }: Props) => {
  return (
    <div className="card">
      <img className="card__img" src={recipe.image} />
      <h2 className="card__secondary-heading">{recipe.cuisine}</h2>
      <h3 className="card__heading">{recipe.name}</h3>
      <Link to={`/recipes/${recipe.id}`} className="card__btn">
        Recipe Details
      </Link>
    </div>
  );
};

export default RecipeCard;
