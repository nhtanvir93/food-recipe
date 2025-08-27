import { useInfiniteQuery } from "@tanstack/react-query";
import recipeQueryKeys from "../../query-keys/recipe-query-keys";
import type { PaginatedFilters } from "../../types/paginatedFilters";
import type { PaginatedRecipeList } from "../../types/recipe";

const api =
  "https://dummyjson.com/recipes/search?select=id,name,instructions,cuisine,image";

const usePaginatedRecipes = (filters: PaginatedFilters) => {
  return useInfiniteQuery({
    queryKey: recipeQueryKeys.paginatedList(filters),
    queryFn: async ({ pageParam }) => {
      const { limit, query } = filters;

      let queryParams = `&skip=${pageParam}&limit=${limit}`;
      if (query !== undefined) queryParams += `&q=${query}`;

      const res = await fetch(api + queryParams, {
        headers: {
          Accept: "application/json",
        },
      });

      const result: PaginatedRecipeList = await res.json();
      return result.recipes;
    },
    getNextPageParam: (lastPage, allPages) => {
      const { limit } = filters;

      if (lastPage.length < limit) return undefined;
      return allPages.length * limit;
    },
    initialPageParam: 0,
    enabled: false,
  });
};

export default usePaginatedRecipes;
