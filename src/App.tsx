import { Outlet } from "react-router-dom";
import "./App.css";
import type { Link as NavLink } from "./components/nav-bar";
import NavBar from "./components/nav-bar";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import FavoriteContextProvider from "./providers/favorite-provider";

const links: NavLink[] = [
  {
    title: "Recipes",
    uri: "/recipes",
  },
  {
    title: "Favorites",
    uri: "/recipes/favorites",
  },
];

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <FavoriteContextProvider>
        <NavBar brandTitle="Food Recipe" links={links} />
        <div className="p-4">
          <Outlet />
        </div>
      </FavoriteContextProvider>
    </QueryClientProvider>
  );
}

export default App;
