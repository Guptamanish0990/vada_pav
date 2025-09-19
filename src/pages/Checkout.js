// src/pages/Checkout.jsx
import React, { useEffect } from "react";
import { useLocation, useSearchParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import Login from "../components/auth/Login";
import Register from "../components/auth/Register";

// bring in the animated login styles (make sure this file exists)
import "../components/auth/login.css";

export default function Checkout() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { search } = useLocation();
  const [params] = useSearchParams();

  // ?auth=login | ?auth=register
  const isRegister = new URLSearchParams(search).get("auth") === "register";
  const next = params.get("next") || "/";

  // If already logged in, bounce to next/home
  useEffect(() => {
    if (user) navigate(next, { replace: true });
  }, [user, next, navigate]);

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h1 className="login-title">
          {isRegister ? "Create Account ✨" : "Welcome Back 👋"}
        </h1>

        {isRegister ? <Register /> : <Login />}
      </div>

      {/* Floating food emojis */}
      <div className="floating-food">🍔</div>
      <div className="floating-food">🥗</div>
      <div className="floating-food">🍕</div>
      <div className="floating-food">🍛</div>
      <div className="floating-food">🥪</div>
      <div className="floating-food">🧁</div>
      <div className="floating-food">🥟</div>
      <div className="floating-food">🌯</div>
    </div>
  );
}
