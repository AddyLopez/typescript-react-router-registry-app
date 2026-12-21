import type { PackageSummary } from "../../api/types/packageSummary";
import { useLoaderData } from "react-router-dom"; // hook gives access to data returned from loader function

function SearchPage() {
  const data = useLoaderData() as { searchResults: PackageSummary[] }; // type assertion

  console.log(data.searchResults);
  return <h2>Search Page</h2>;
}

export default SearchPage;
