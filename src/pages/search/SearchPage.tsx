import type { SearchLoaderResult } from "./searchLoader";
import { useLoaderData } from "react-router-dom"; // hook gives access to data returned from loader function
import PackageListItem from "../../components/PackageListItem";

function SearchPage() {
  const { searchResults } = useLoaderData() as SearchLoaderResult; // type assertion robustly connected via Typescript to searchLoader.ts for flagging errors

  const renderedResults = searchResults.map((result) => {
    return <PackageListItem _package={result} key={result.name} />;
  });
  return (
    <section>
      <h1 className="text-2xl font-bold my-6">Search Results</h1>
      <section className="space-y-4 mt-4">{renderedResults}</section>
    </section>
  );
}

export default SearchPage;
