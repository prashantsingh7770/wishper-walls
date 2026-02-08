import React from "react";
import bg404 from "../assets/404.jpg"; // adjust path if needed

const NotFound = () => {
  return (
    <div
      className="h-screen w-screen flex items-center justify-center bg-cover bg-center text-white"
      style={{ backgroundImage: `url(${bg404})` }}
    >
      <div className="bg-black/50 p-8 rounded-xl text-center">
        <h1 className="text-5xl font-bold mb-4">404</h1>
        <p className="text-lg mb-6">Oops! Page not found.</p>
        <a
          href="/"
          className="px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-lg text-white font-semibold transition"
        >
          Go Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;