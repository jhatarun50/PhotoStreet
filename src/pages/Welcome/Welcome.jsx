import { Link } from "react-router-dom";
import { LOGO_URL } from "../../lib/media";
import "./Welcome.css";

function Welcome() {
  return (
    <div className="welcome-page">

      <img
        src={LOGO_URL}
        alt="PhotoStreets Logo"
        className="welcome-logo"
      />

      <h1>PHOTO STREETS</h1>

      <p>Welcome to PhotoStreets</p>

      <Link
        to="/application"
        className="enter-button"
      >
        ENTER PORTAL
      </Link>

    </div>
  );
}

export default Welcome;