import { Link } from "react-router-dom"; // declaratively navigate a user within app
import SearchInput from "./SearchInput";

function Header() {
  return (
    <header className="flex items-center justify-between border-b border-gray-300 h-20">
      <div className="flex items-center text-sm">
        <Link to="/" className="text-2xl font-bold">
          NPM Registry
        </Link>
      </div>
      <div className="w-sm max-w-xl ml-4">
        <SearchInput />
      </div>
    </header>
  );
}

export default Header;
