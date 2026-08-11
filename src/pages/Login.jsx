import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";
import adminConfig from "../config/adminConfig";

function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {

    if (username === "" || password === "") {
      alert("Please enter username and password");
      return;
    }
if (
  username === adminConfig.username &&
  password === adminConfig.password
) {

  localStorage.setItem(
    "isAdminLoggedIn",
    "true"
  );

  navigate("/dashboard");
} else {
      alert("Invalid username or password");
    }

  };

  return (

    <div className="login-container">

      <div className="login-box">

        <h2>📚 Library Management System</h2>

        <div className="input-box">

          <input
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e) =>
              setUsername(e.target.value)
            }
          />

        </div>

        <div className="input-box">

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

        </div>

        <button onClick={handleLogin}>
          Login
        </button>

      </div>

    </div>

  );
}

export default Login;