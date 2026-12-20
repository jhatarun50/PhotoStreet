import { Link, useNavigate } from "react-router-dom";
import { LOGO_URL } from "../../lib/media";
import { useState } from "react";
import "./Auth.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (event) => {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      // ==========================================
      // CLIENT LOGIN API
      // ==========================================

      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            email: email.trim(),
            password,
          }),
        }
      );

      const data = await response.json();

      console.log("Login response:", data);

      // ==========================================
      // LOGIN ERROR
      // ==========================================

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Login failed"
        );
      }

      // ==========================================
      // SAVE CLIENT JWT TOKEN
      // ==========================================
      localStorage.removeItem("clientToken")
      localStorage.removeItem("clientUser")
      
      localStorage.setItem(
        "clientToken",
        data.token
      );

      // ==========================================
      // SAVE CLIENT USER
      // ==========================================

      localStorage.setItem(
        "clientUser",
        JSON.stringify(data.user)
      );

      // ==========================================
      // VERIFY TOKEN WAS SAVED
      // ==========================================

      console.log(
        "Client login successful"
      );

      console.log(
        "Saved token:",
        localStorage.getItem(
          "clientToken"
        )
      );

      console.log(
        "Saved user:",
        JSON.parse(
          localStorage.getItem(
            "clientUser"
          )
        )
      );

      // ==========================================
      // REDIRECT
      // ==========================================

      navigate("/home");
    } catch (error) {
      console.error(
        "Client login error:",
        error
      );

      setError(
        error.message ||
          "Unable to login. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  
  return (
    <div className="auth-page">

      <div className="auth-card">

        {/* ======================================
            LOGO
        ====================================== */}

        <img
          src={LOGO_URL}
          alt="PhotoStreets Logo"
          className="auth-logo"
        />

        {/* ======================================
            HEADING
        ====================================== */}

        <h1>
          Welcome Back
        </h1>

        <p className="auth-subtitle">
          Sign in to your PhotoStreets portal
        </p>

        {/* ======================================
            ERROR MESSAGE
        ====================================== */}

        {error && (
          <p className="auth-error">
            {error}
          </p>
        )}

        {/* ======================================
            LOGIN FORM
        ====================================== */}

        <form onSubmit={handleLogin}>

          {/* EMAIL */}

          <label>
            Email
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(event) =>
              setEmail(event.target.value)
            }
            required
          />

          {/* PASSWORD */}

          <label>
            Password
          </label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(event) =>
              setPassword(
                event.target.value
              )
            }
            required
          />

          {/* LOGIN BUTTON */}

          <button
            type="submit"
            className="auth-button"
            disabled={loading}
          >
            {loading
              ? "SIGNING IN..."
              : "SIGN IN"}
          </button>

        </form>

        {/* ======================================
            SIGNUP
        ====================================== */}

        <p className="signup-text">
          Don't have an account?{" "}

          <Link to="/signup">
            Sign up
          </Link>
        </p>

      </div>

    </div>
  );
}

export default Login;