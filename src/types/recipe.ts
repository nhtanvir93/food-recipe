export interface Recipe {
  id: number;
  name: string;
  instructions: string[];
  cuisine: string;
  image: string;
}

export interface PaginatedRecipeList {
  recipes: Recipe[];
  total: number;
  skip: number;
  limit: number;
}
