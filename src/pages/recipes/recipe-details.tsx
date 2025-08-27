import { useParams } from "react-router-dom";
import SingleRecipeDetails from "../../components/recipe/recipe-details";
import useRecipeDetails from "../../queries/recipe/useRecipeDetails";
import Error from "../../components/error";

const RecipeDetails = () => {
  const { id } = useParams<{ id: string }>();

  const { data: recipe } = useRecipeDetails(id as string);

  return (
    <div>
      <h3 className="page__header">Recipe Details</h3>
      {!recipe && (
        <Error errorMsg="Sorry, no recipe details found for display" />
      )}
      {recipe && <SingleRecipeDetails recipe={recipe} />}
    </div>
  );
};

export default RecipeDetails;
