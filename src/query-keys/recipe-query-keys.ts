import type { PaginatedFilters } from "../types/paginatedFilters";

const recipeQueryKeys = {
  all: ["recipes"],
  list: () => [...recipeQueryKeys.all, "list"],
  paginatedList: (filters: PaginatedFilters) => [
    ...recipeQueryKeys.list(),
    filters,
  ],
  details: (id: string) => [...recipeQueryKeys.all, "details", id],
};

export default recipeQueryKeys;
