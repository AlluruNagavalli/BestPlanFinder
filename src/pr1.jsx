import React, { useState } from "react";

export default function LoginRegister() {
  const [isSignIn, setIsSignIn] = useState(true);

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-green-400 to-blue-600">
      <div className="bg-white rounded-2xl shadow-2xl w-96 p-8 text-center">
        <h2 className="text-2xl font-bold mb-6 text-blue-800">
          {isSignIn ? "Sign In" : "Sign Up"}
        </h2>

        {isSignIn ? (
          <>
            <input
              type="text"
              placeholder="Email or Phone"
              className="w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            <button className="w-full p-3 bg-gradient-to-r from-green-400 to-blue-600 text-white rounded-lg font-semibold hover:scale-105 hover:shadow-lg transition-transform">
              Sign In
            </button>
            <a href="#" className="block mt-3 text-blue-700 hover:text-green-500">
              Forgot Password?
            </a>
          </>
        ) : (
          <>
            <input
              type="email"
              placeholder="Email"
              className="w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            <input
              type="text"
              placeholder="Phone Number"
              className="w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            <button className="w-full p-3 bg-gradient-to-r from-green-400 to-blue-600 text-white rounded-lg font-semibold hover:scale-105 hover:shadow-lg transition-transform">
              Register
            </button>
          </>
        )}

        <button className="w-full p-3 mt-4 bg-red-500 text-white rounded-lg hover:scale-105 hover:shadow-lg transition-transform">
          Continue with Google
        </button>
        <button className="w-full p-3 mt-2 bg-blue-700 text-white rounded-lg hover:scale-105 hover:shadow-lg transition-transform">
          Continue with Facebook
        </button>

        <div className="mt-6 text-sm">
          {isSignIn ? (
            <>
              Don't have an account? {" "}
              <span
                className="text-blue-800 font-semibold cursor-pointer hover:text-green-500"
                onClick={() => setIsSignIn(false)}
              >
                Sign Up
              </span>
            </>
          ) : (
            <>
              Already have an account? {" "}
              <span
                className="text-blue-800 font-semibold cursor-pointer hover:text-green-500"
                onClick={() => setIsSignIn(true)}
              >
                Sign In
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
