import type { SearchLoaderResult } from "./searchLoader";
import { useLoaderData } from "react-router-dom"; // hook gives access to data returned from loader function

function SearchPage() {
  const data = useLoaderData() as SearchLoaderResult; // type assertion robustly connected via Typescript to searchLoader.ts for flagging errors

  console.log(data.searchResults);
  return <h2>Search Page</h2>;
}

export default SearchPage;
