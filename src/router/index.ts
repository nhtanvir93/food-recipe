import { createBrowserRouter, redirect } from "react-router-dom";
import FavoriteRecipeList from "../pages/recipes/favorite-recipe-list";
import PaginatedRecipeList from "../pages/recipes/paginated-recipe-list";
import RecipeDetails from "../pages/recipes/recipe-details";
import App from "../App";

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        index: true,
        loader: () => redirect("/recipes"),
      },
      {
        path: "recipes",
        children: [
          {
            index: true,
            Component: PaginatedRecipeList,
          },
          {
            path: ":id",
            Component: RecipeDetails,
          },
          {
            path: "favorites",
            Component: FavoriteRecipeList,
          },
        ],
      },
    ],
  },
]);

export default router;
