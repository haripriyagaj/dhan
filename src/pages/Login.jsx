import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock, FaGoogle } from "react-icons/fa";

const Login = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-violet-200 via-blue-100 to-indigo-200 px-4">
      <div className="relative bg-white/80 backdrop-blur-lg shadow-2xl rounded-2xl w-full max-w-md p-8 space-y-6 border border-gray-100">
        {/* Close Button */}
        <button
          onClick={() => navigate("/")}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 font-bold text-xl"
        >
          &times;
        </button>

        {/* Heading */}
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-800">Welcome Back</h2>
          <p className="text-gray-600 mt-2">Login to continue your journey 🚀</p>
        </div>

        {/* Email */}
        <div className="relative">
          <FaEnvelope className="absolute left-3 top-3 text-gray-400" />
          <input
            type="email"
            placeholder="Email Address"
            className="w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-violet-500"
          />
        </div>

        {/* Password */}
        <div className="relative">
          <FaLock className="absolute left-3 top-3 text-gray-400" />
          <input
            type="password"
            placeholder="Password"
            className="w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-violet-500"
          />
        </div>

        {/* Remember + Forgot */}
        <div className="flex justify-between items-center text-sm">
          <label className="flex items-center space-x-2">
            <input type="checkbox" className="accent-violet-600" />
            <span className="text-gray-600">Remember me</span>
          </label>
          <a href="#forgot" className="text-violet-600 hover:underline">
            Forgot password?
          </a>
        </div>

        {/* Sign In Button */}
        <button className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white py-2 rounded-lg font-semibold shadow-md hover:opacity-90 transition">
          Sign In
        </button>

        {/* OR divider */}
        <div className="flex items-center">
          <div className="flex-grow h-px bg-gray-300"></div>
          <span className="px-3 text-gray-500 text-sm">OR</span>
          <div className="flex-grow h-px bg-gray-300"></div>
        </div>

        {/* Google Login */}
        <button className="w-full flex items-center justify-center border rounded-lg py-2 space-x-2 hover:bg-gray-50 transition">
          <FaGoogle className="text-red-500" />
          <span className="font-medium text-gray-700">Continue with Google</span>
        </button>
        <button
  onClick={() => navigate("/volunteer-login")}
  className="w-full mt-3 py-2 rounded-lg border-2 border-purple-600 text-purple-600 font-semibold hover:bg-purple-50 transition"
>
  Volunteer Login
</button>


        {/* Signup Link */}
        <p className="text-center text-gray-600 text-sm">
          Don’t have an account?{" "}
          <Link to="/fundraiser" className="text-violet-600 font-semibold">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
