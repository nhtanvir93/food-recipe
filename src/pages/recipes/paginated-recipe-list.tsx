import { useEffect, useState } from "react";
import Error from "../../components/error";
import LoadMore from "../../components/load-more";
import Loading from "../../components/loading";
import RecipeList from "../../components/recipe/recipe-list";
import Search from "../../components/search";
import usePaginatedRecipes from "../../queries/recipe/usePaginatedRecipes";

const PaginatedRecipeList = () => {
  const [searchKey, setSearchKey] = useState("");
  const {
    data,
    isFetching,
    error,
    refetch: search,
    hasNextPage,
    fetchNextPage,
  } = usePaginatedRecipes({ limit: 20, query: searchKey });

  useEffect(() => {
    search();
  }, [searchKey, search]);

  return (
    <div>
      <div className="w-[500px] mx-auto">
        <Search onSearch={(searchKey: string) => setSearchKey(searchKey)} />
      </div>
      <h3 className="page__header">Recipes</h3>
      {data?.pages[0].length === 0 && (
        <Error errorMsg="Sorry, no recipe found for display." />
      )}
      {error && <Error errorMsg={error.message} />}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-4 sm:grid-cols-2">
        {data?.pages.map((page, idx) => (
          <RecipeList key={`recipe-page${idx}`} recipes={page} />
        ))}
      </div>
      {isFetching && <Loading />}
      <LoadMore show={hasNextPage} load={fetchNextPage} />
    </div>
  );
};

export default PaginatedRecipeList;
