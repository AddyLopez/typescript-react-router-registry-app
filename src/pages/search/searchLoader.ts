import { searchPackages } from "../../api/queries/searchPackages";

// type Request is an interface of the Fetch APi
export async function searchLoader({ request }: { request: Request }) {
  // request is not an API request. It represents info related to a user navigating to this path
  const { searchParams } = new URL(request.url); // builds URL from url property of request, using built-in URL object class in browser
  const term = searchParams.get("term"); // searchParams is the query string from URL. Could be a string or null

  if (!term) {
    throw new Error("Search term must be provided.");
  }

  const results = await searchPackages(term);

  // easy to augment object with additional properties in future for different requests
  return {
    searchResults: results,
  };
}
