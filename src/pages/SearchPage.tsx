import { useLoaderData } from "react-router-dom"; // hook gives access to data returned from loader function

function SearchPage() {
  const data = useLoaderData();

  console.log(data);
  return <h2>Search Page</h2>;
}

export default SearchPage;
