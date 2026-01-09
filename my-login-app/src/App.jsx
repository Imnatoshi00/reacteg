import React, { useState } from "react";
import "./App.css";

function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isRegister) {
      if (password !== confirm) {
        alert("Passwords do not match!");
        return;
      }
      alert(`Registered with Email: ${email}\nPassword: ${password}`);
    } else {
      alert(`Logged in with Email: ${email}\nPassword: ${password}`);
    }
  };

  return (
    <div className="login-container">
    <h1>
  {isRegister ? "Create Account " : "Login "}
  <span className="wave-hand">👋</span>
</h1>

      <form onSubmit={handleSubmit}>
        <p>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </p>
        <p>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </p>

        {/* Confirm password only in register mode */}
        {isRegister && (
          <p>
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
            />
          </p>
        )}

        <p>
          <button type="submit">{isRegister ? "Register" : "Login"}</button>
        </p>
      </form>

      {/* Toggle link */}
      <p className="toggle-link">
        {isRegister ? (
          <>
            Already have an account?{" "}
            <span onClick={() => setIsRegister(false)}>Login</span>
          </>
        ) : (
          <>
            Don't have an account?{" "}
            <span onClick={() => setIsRegister(true)}>Create New Account</span>
          </>
        )}
      </p>
    </div>
  );
}

export default Login;
