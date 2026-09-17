import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";

function Login() {
  const navigate = useNavigate();

  const handleLogin = (event) => {
    event.preventDefault();

    navigate("/home");
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <img
          src="/logo/photostreets.png"
          alt="PhotoStreets Logo"
          className="auth-logo"
        />

        <h1>Welcome Back</h1>

        <p className="auth-subtitle">
          Sign in to your PhotoStreets portal
        </p>

        <form onSubmit={handleLogin}>
          <label>Email</label>

          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Enter your password"
            required
          />

          <button
            type="submit"
            className="auth-button"
          >
            SIGN IN
          </button>
        </form>

        <p className="signup-text">
          Don't have an account?{" "}
          <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;