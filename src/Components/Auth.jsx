import React, { useState } from "react";
import {
  useSignInEmailPassword,
  useSignUpEmailPassword,
  useAuthenticationStatus,
} from "@nhost/react";
import { useNavigate } from "react-router-dom";

export default function Auth() {
  const { signInEmailPassword } = useSignInEmailPassword();
  const { signUpEmailPassword } = useSignUpEmailPassword();
  const { isAuthenticated } = useAuthenticationStatus();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSignIn = async () => {
    setError("");
    const res = await signInEmailPassword(email, password);
    if (res.isError) {
      setError(res.error.message);
    } else {
      navigate("/chat"); // ✅ Redirect after login
    }
  };

  const handleSignUp = async () => {
    setError("");
    const res = await signUpEmailPassword(email, password);
    if (res.isError) {
      setError(res.error.message);
    } else {
      navigate("/chat"); // ✅ Redirect after signup
    }
  };

  if (isAuthenticated) {
    navigate("/chat"); // ✅ Auto-redirect if already logged in
  }

  return (
    <div className="auth-form">
      <h2>Chatbot Login</h2>
      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      {error && <p className="error">{error}</p>}
      <div className="btn-group">
        <button className="btn" onClick={handleSignIn}>
          Sign In
        </button>
        <button className="btn secondary" onClick={handleSignUp}>
          Sign Up
        </button>
      </div>
    </div>
  );
}
