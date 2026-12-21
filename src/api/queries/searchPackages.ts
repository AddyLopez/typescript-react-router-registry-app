import type { PackageSummary } from "../types/packageSummary";

// interface is defined here and not in a separate file because it's not used in other files
interface SearchResponse {
  objects: {
    package: {
      name: string;
      description: string;
      version: string;
      keywords: string[];
    };
  }[];
}

export async function searchPackages(term: string): Promise<PackageSummary[]> {
  // use loader to fetch data from NPM Registry API
  const response = await fetch(
    `https://registry.npmjs.org/-/v1/search?text=${term}&size=20`,
  );
  const data: SearchResponse = await response.json();

  // reformat searchResults of type SearchResponse to conform to type PackageSummary
  return data.objects.map((searchResult) => {
    return {
      name: searchResult.package.name,
      description: searchResult.package.description,
      version: searchResult.package.version,
      keywords: searchResult.package.keywords,
    };
  });
}
