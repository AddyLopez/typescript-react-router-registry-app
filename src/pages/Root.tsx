import { Outlet } from "react-router-dom"; // React Router component that uses Context system to display correct page
import Header from "../components/Header";

function Root() {
  return (
    <div>
      <Header />
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default Root;
