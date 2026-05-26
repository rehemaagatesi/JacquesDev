import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";


import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaUserPlus,
} from "react-icons/fa";

const Register = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [user, setUser] = useState({
    UserName: "",
    Email: "",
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
        "http://localhost:8000/auth/api/sign-up",
        user
      );

      if (res.data && res.data.status) {
        navigate("/login");
      }
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative">
      <InteractiveAuthBackground />

      <div className="relative z-10 w-full max-w-md bg-white/70 backdrop-blur-md shadow-xl rounded-3xl p-8 border border-white/40">
        
        <div className="text-center mb-8">

          <h1 className="text-3xl font-bold text-slate-800">
            Register
          </h1>

          <p className="text-slate-500 mt-2">
            Create your account
          </p>
        </div>

        <form onSubmit={HandleSubmit} className="space-y-5">
          
          {/* Error */}
          {error && (
            <div className="bg-red-100 border border-red-300 text-red-700 px-4 py-3 rounded-xl">
              {error}
            </div>
          )}

          {/* Username */}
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

          {/* Email */}
          <div>
            <label className="block text-slate-700 font-medium mb-2">
              Email
            </label>

            <div className="flex items-center border border-slate-300 rounded-xl px-4 bg-slate-50">
              
              <FaEnvelope className="text-slate-400" />

              <input
                type="email"
                name="Email"
                value={user.Email}
                onChange={HandleInput}
                placeholder="Enter email"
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

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-4 rounded-xl transition flex items-center justify-center gap-2"
          >
            {loading ? (
              "Creating Account..."
            ) : (
              <>
                <FaUserPlus />
                Register
              </>
            )}
          </button>

          {/* Login Link */}
          <p className="text-center text-slate-600">
            Already have an account?{" "}
            
            <Link
              to="/login"
              className="text-purple-600 font-semibold hover:underline"
            >
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
