import Error from "../error";
import RecipeCard from "./recipe-card";
import type { Recipe } from "../../types/recipe";

interface Props {
  recipes: Recipe[];
}

const RecipeList = ({ recipes }: Props) => {
  return (
    <>
      {recipes &&
        recipes.length > 0 &&
        recipes.map((recipe) => (
          <div key={recipe.id}>
            <RecipeCard recipe={recipe} />
          </div>
        ))}
    </>
  );
};

export default RecipeList;
