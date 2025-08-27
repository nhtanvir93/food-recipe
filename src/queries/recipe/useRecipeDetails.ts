import { useQuery } from "@tanstack/react-query";
import recipeQueryKeys from "../../query-keys/recipe-query-keys";
import type { Recipe } from "../../types/recipe";

const api =
  "https://dummyjson.com/recipes/#ID#?select=id,name,instructions,cuisine,image";

const useRecipeDetails = (id: string) => {
  return useQuery<Recipe | null>({
    queryKey: recipeQueryKeys.details(id),
    queryFn: async () => {
      const endpoint = api.replace("#ID#", id);

      try {
        const res = await fetch(endpoint, {
          headers: {
            Accept: "application/json",
          },
        });

        if (!res.ok)
          throw new Error(`Failed to fetch recipe details with id - ${id}`);

        const result: Recipe = await res.json();
        return result;
      } catch (error: any) {
        console.log("errr");
        return null;
      }
    },
  });
};

export default useRecipeDetails;
