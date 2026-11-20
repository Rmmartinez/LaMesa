import { Link } from "react-router";

function Navbar() {
  return (
    <header>
      <nav>
        <Link to="/">La Mesa de juegos</Link>

        <Link to="/juegos">Juegos</Link>
      </nav>
    </header>
  );
}

export default Navbar;
