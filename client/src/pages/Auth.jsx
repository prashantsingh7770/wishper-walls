// Auth.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import api from "../api.js";

export default function LoginSignup() {
  const [active, setActive] = useState(false); // false = login, true = signup
  const [message, setMessage] = useState(""); // to show server errors
  const [loading, setLoading] = useState(false); // loading state for btn

  const { login } = useAuth();

  // initialize navigate
  const navigate = useNavigate();

  // Initial form states for login and signup
  const [formData, setFormData] = useState({
    name: "", // only used in signup
    email: "",
    password: "",
  });

  // helper function for console error
  const logAxiosError = (context, error) => {
    console.group(`Auth Error: ${context}`);

    if (error.response) {
      // server responded with status code outside 2XX
      console.error("Status:", error.response.status);
      console.error("Data: ", error.response.data);
      console.error("Headers: ", error.response.headers);
    } else if (error.request) {
      // req made but no res
      console.error("Error msg: ", error.message);
    } else {
      // Error setting up req      
      console.error("Error msg:", error.message);
    }
    console.error("Full Error Obj:", error);
    console.groupEnd();
  };

  // Update form state dynamically
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Reset form when switching between login/signup
  const handleToggle = (value) => {
    setActive(value);
    setFormData({ name: "", email: "", password: "" });
    setMessage("");
  }

  //handle signup
  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await api.post("/signup", {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });

      // Signup successful → switch to login
      // console.info("[Signup success]", res.data);
      setMessage("Signup successful! Please login.");
      handleToggle(false); // switch to login
    } catch (error) {
      logAxiosError("Signup", error);
      setMessage(error.response?.data?.message || "Signup failed. Please try again");
    }
    setLoading(false);
  };

  // handle signin
  const handleSigninSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await api.post("/login", {
        email: formData.email,
        password: formData.password,
      });

      const data = res.data;

      // Login successful → store JWT
      login({ access: data.access, refresh: data.refresh });

      setMessage("Login successful!");

      navigate("/"); // to redirect to homepage after successful login
    } catch (error) {
      logAxiosError("Signin", error);
      setMessage(error.response?.data?.message || "Server error. Try again later.");
    }
    setLoading(false);
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-r from-gray-200 to-indigo-100">
      <div
        className={`relative bg-white rounded-2xl shadow-lg overflow-hidden w-[768px] max-w-full min-h-[480px] transition-all duration-700 ${active ? "active" : ""
          }`}
      >
        {/* Sign Up Form */}
        <div
          className={`absolute top-0 left-0 w-1/2 h-full flex flex-col items-center justify-center px-10 transition-all duration-700 ${active
            ? "translate-x-full opacity-100 z-20 animate-fadeIn"
            : "opacity-0 z-10"
            }`}
        >
          <form
            className="flex flex-col items-center justify-center w-full"
            onSubmit={handleSignupSubmit} // for signup
          >
            <h1 className="text-2xl font-bold">Create Account</h1>
            <span className="text-xs text-gray-500">
              or use your email for registration
            </span>
            <input
              type="text"
              placeholder="Name"
              name="name"
              className="bg-gray-100 mt-2 p-2 rounded-md w-full outline-none"
              value={formData.name}
              onChange={handleChange}
            />
            <input
              type="email"
              placeholder="Email"
              name="email"
              className="bg-gray-100 mt-2 p-2 rounded-md w-full outline-none"
              value={formData.email}
              onChange={handleChange}
            />
            <input
              type="password"
              placeholder="Password"
              name="password"
              className="bg-gray-100 mt-2 p-2 rounded-md w-full outline-none"
              value={formData.password}
              onChange={handleChange}
            />
            <button className="bg-pink-500 text-white uppercase mt-4 py-2 px-10 rounded-md hover:bg-pink-900">
              {loading ? "Signing Up..." : "Sign Up"}
            </button>
          </form>
        </div>

        {/* Sign In Form */}
        <div
          className={`absolute top-0 left-0 w-1/2 h-full flex flex-col items-center justify-center px-10 transition-all duration-700 ${active ? "translate-x-full opacity-0 z-10" : "opacity-100 z-20"
            }`}
        >
          <form
            className="flex flex-col items-center justify-center w-full"
            onSubmit={handleSigninSubmit} // for signin
          >
            <h1 className="text-2xl font-bold">Sign In</h1>
            <span className="text-xs text-gray-500">
              or use your email password
            </span>
            <input
              type="email"
              placeholder="Email"
              name="email"
              className="bg-gray-100 mt-2 p-2 rounded-md w-full outline-none"
              value={formData.email}
              onChange={handleChange}
            />
            <input
              type="password"
              placeholder="Password"
              name="password"
              className="bg-gray-100 mt-2 p-2 rounded-md w-full outline-none"
              value={formData.password}
              onChange={handleChange}
            />
            {/* <a href="#" className="text-sm text-gray-500 mt-2">
              Forget Your Password?
            </a> */}
            <button className="bg-pink-500 text-white uppercase mt-4 py-2 px-10 rounded-md hover:bg-pink-700">
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>
        </div>

        {/* Toggle Container */}
        <div
          className={`absolute top-0 left-1/2 w-1/2 h-full overflow-hidden transition-all duration-700 rounded-l-[150px] ${active ? "-translate-x-full rounded-r-[150px] rounded-l-sm" : ""
            }`}
        >
          <div
            className={`bg-gradient-to-r from-orange-500 to-pink-500 text-white relative -left-full w-[200%] h-full transition-transform duration-700 ${active ? "translate-x-1/2" : "translate-x-0"
              }`}
          >
            <div
              className={`absolute w-1/2 h-full flex flex-col items-center justify-center px-8 text-center top-0 transition-all duration-700 bg-gradient-to-r from-orange-500 to-pink-500 ${active ? "translate-x-0" : "-translate-x-[200%]"
                }`}
            >
              <h1 className="text-2xl font-bold">Welcome Back!</h1>
              <p className="text-sm my-4">
                Enter your personal details to use all site features
              </p>
              <button
                onClick={() => handleToggle(false)}
                className="border border-white px-8 py-2 rounded-md uppercase text-sm hover:bg-pink-700"
              >
                Sign In
              </button>
            </div>

            <div
              className={`absolute right-0 w-1/2 h-full flex flex-col items-center justify-center px-8 text-center top-0 transition-all duration-700 bg-gradient-to-l from-orange-500 to-pink-500 ${active ? "translate-x-[200%]" : "translate-x-0"
                }`}
            >
              <h1 className="text-2xl font-bold">Hello, Friend!</h1>
              <p className="text-sm my-4">
                Register with your personal details to use all site features
              </p>
              <button
                onClick={() => handleToggle(true)}
                className="border border-white px-8 py-2 rounded-md uppercase text-sm hover:bg-pink-700"
              >
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Display server message */}
      {message && (
        <p className="absolute bottom-10 text-red-500 text-center w-full">
          {message}
        </p>
      )}
    </div>
  );
}
