import { Link } from "react-router-dom"; // declaratively navigate a user within app

function Header() {
  return (
    <header>
      <Link to="/">NPM Registry</Link>
    </header>
  );
}

export default Header;
