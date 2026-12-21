import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Root from "./pages/Root";
import HomePage from "./pages/HomePage";
import SearchPage from "./pages/SearchPage";
import DetailsPage from "./pages/DetailsPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "/search",
        element: <SearchPage />,
        loader: async ({ request }) => {
          // request is not an API request. It represents info related to a user navigating to this path
          const { searchParams } = new URL(request.url); // builds URL from url property of request, using built-in URL object class in browser
          const term = searchParams.get("term"); // searchParams is the query string from URL. Could be a string or null

          if (!term) {
            throw new Error("Search term must be provided.");
          }

          // use loader to fetch data from NPM Registry API
          const response = await fetch(
            `https://registry.npmjs.org/-/v1/search?text=${term}&size=20`,
          );
          const data = await response.json();

          return data.objects;
        },
      },
      {
        path: "/packages/:name",
        element: <DetailsPage />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
