import { useState } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, MessageSquare, Menu, X } from "lucide-react";
import { VscAccount } from "react-icons/vsc";
import { useAuth } from "../contexts/AuthContext";
import { useUser } from "../contexts/UserContext";

export default function Navbar() {
  const { logout } = useAuth();
  const { user } = useUser();

  const [isOpen, setIsOpen] = useState(false); // mobile menu
  const [accountOpen, setAccountOpen] = useState(false); // account dropdown

  return (
    <nav className="bg-gradient-to-r from-orange-500 to-pink-500 shadow-md fixed w-full top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link to="/" className="text-xl font-bold text-white">
            WHISPER WALLS
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Link
                to="/explore"
                className="flex items-center gap-2 text-white hover:text-gray-200"
              >
                <Compass className="w-5 h-5" />
                Explore
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Link
                to="/create"
                className="flex items-center gap-2 text-white hover:text-gray-200"
              >
                <MessageSquare className="w-5 h-5" />
                Leave Whisper
              </Link>
            </motion.div>

            {/* Account Dropdown */}
            <div className="relative">
              <button
                onClick={() => setAccountOpen((prev) => !prev)}
                className="p-2 rounded-full hover:bg-white/20 transition"
              >
                <VscAccount className="w-6 h-6 text-white" />
              </button>

              <AnimatePresence>
                {accountOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 mt-2 w-40 bg-white shadow-lg rounded-xl py-2 z-50"
                  >
                    {user ? (
                      <>
                        <Link
                          to="/account"
                          className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
                        >
                          Your Account
                        </Link>
                        <hr className="my-1" />
                        <button
                          onClick={logout}
                          className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
                        >
                          Logout
                        </button>
                      </>
                    ) : (
                      <Link
                        to="/auth"
                        className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
                      >
                        Login / SignUp
                      </Link>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded hover:bg-gray-100 focus:outline-none"
          >
            {isOpen ? (
              <X size={24} className="text-white" />
            ) : (
              <Menu size={24} className="text-white" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gradient-to-r from-orange-500 to-pink-500 shadow-md px-4 pt-2 pb-4 space-y-2">
          <motion.div whileHover={{ scale: 1.1 }}>
            <Link
              to="/explore"
              className="flex items-center gap-2 text-white hover:text-gray-200"
              onClick={() => setIsOpen(false)}
            >
              <Compass className="w-5 h-5" />
              Explore
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.1 }}>
            <Link
              to="/create"
              className="flex items-center gap-2 text-white hover:text-gray-200"
              onClick={() => setIsOpen(false)}
            >
              <MessageSquare className="w-5 h-5" />
              Whisper
            </Link>
          </motion.div>

          {/* Account in Mobile */}
          <motion.div whileHover={{ scale: 1.05 }}>
            <Link
              to="/account"
              className="flex items-center gap-2 text-white hover:text-gray-200"
              onClick={() => setIsOpen(false)}
            >
              <VscAccount className="w-5 h-5" />
              Account
            </Link>
          </motion.div>
        </div>
      )}
    </nav>
  );
}
