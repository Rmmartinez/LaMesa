import { Link } from "react-router";
import logo from "../assets/img/logo.png";

function Logo() {
  return (
    <Link to="/" className="lm-logo d-inline-flex">
      <img src={logo} alt="La Mesa - Juegos de mesa" className="lm-logo-img" />
    </Link>
  );
}

export default Logo;
