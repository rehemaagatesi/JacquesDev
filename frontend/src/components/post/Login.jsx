import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";

import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaUser,
  FaEyeSlash,
  FaSignInAlt,
} from "react-icons/fa";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [user, setUser] = useState({
    UserName: "",
    Password: "",
  });

  const HandleInput = (e) => {
    const { name, value } = e.target;

    setUser({ ...user, [name]: value });
    setError("");
  };

  const HandleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const res = await axios.post(
        "http://localhost:8000/auth/api/Login",
        user
      );

      if (res.data && res.data.token) {
        login(res.data.user, res.data.token);
        navigate("/");
      }

    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      
      <div className="w-full max-w-md bg-white shadow-xl rounded-3xl p-8">
        
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-800">
            Login
          </h1>

          <p className="text-slate-500 mt-2">
            Sign in to your account
          </p>
        </div>

        <form onSubmit={HandleSubmit} className="space-y-5">
          
          {/* Error */}
          {error && (
            <div className="bg-red-100 border border-red-300 text-red-700 px-4 py-3 rounded-xl">
              {error}
            </div>
          )}

          {/* Email */}
          <div>
            <label className="block text-slate-700 font-medium mb-2">
              Username
            </label>

            <div className="flex items-center border border-slate-300 rounded-xl px-4 bg-slate-50">
              
              <FaUser className="text-slate-400" />

              <input
                type="text"
                name="UserName"
                value={user.UserName}
                onChange={HandleInput}
                placeholder="Enter username"
                required
                className="w-full bg-transparent p-4 outline-none"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-slate-700 font-medium mb-2">
              Password
            </label>

            <div className="flex items-center border border-slate-300 rounded-xl px-4 bg-slate-50">
              
              <FaLock className="text-slate-400" />

              <input
                type={showPassword ? "text" : "password"}
                name="Password"
                value={user.Password}
                onChange={HandleInput}
                placeholder="Enter password"
                required
                className="w-full bg-transparent p-4 outline-none"
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
                className="text-slate-500"
              >
                {showPassword ? (
                  <FaEyeSlash />
                ) : (
                  <FaEye />
                )}
              </button>
            </div>
          </div>

          {/* Forgot Password */}
          <div className="flex justify-end">
            <Link
              to="#"
              className="text-sm text-blue-600 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl transition flex items-center justify-center gap-2"
          >
            {loading ? (
              "Signing In..."
            ) : (
              <>
                <FaSignInAlt />
                Sign In
              </>
            )}
          </button>

          {/* Register */}
          <p className="text-center text-slate-600">
            Don’t have an account?{" "}
            
            <Link
              to="/register"
              className="text-blue-600 font-semibold hover:underline"
            >
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
