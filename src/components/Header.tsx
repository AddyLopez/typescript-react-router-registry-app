import { Link } from "react-router-dom"; // declaratively navigate a user within app
import SearchInput from "./SearchInput";

function Header() {
  return (
    <header>
      <Link to="/">NPM Registry</Link>
      <SearchInput />
    </header>
  );
}

export default Header;
