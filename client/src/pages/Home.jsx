import React from "react";
import Login from "../components/auth/Login";

const Home = () => {
  return (
    <main
      className="w-full min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-950 via-gray-900 to-black-800 text-white-300 relative overflow-hidden"
    >
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-500 opacity-5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-500 opacity-5 rounded-full blur-3xl"></div>
      
      <div className="container max-w-md mx-auto px-4 py-12 relative z-10">
        {/* Brand Section */}
        <div className="text-center mb-8">
          <div className="inline-block mb-6 px-4 py-2 bg-indigo-500 bg-opacity-10 rounded-full border border-indigo-500 border-opacity-20">
            <p className="text-indigo-400 text-sm font-semibold">Welcome to trackhiring</p>
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">Get Hired Faster</h1>
          <p className="text-gray-400">Track applications. Stay organized. Land your dream job.</p>
        </div>

        {/* Login Card */}
        <div className="bg-black-700 border border-gray-700 rounded-2xl shadow-2xl p-8 backdrop-blur-sm">
          <Login />
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-500 text-sm">
          <p>© 2026 trackhiring by Lakshya Khetan</p>
        </div>
      </div>
    </main>
  );
};

export default Home;
