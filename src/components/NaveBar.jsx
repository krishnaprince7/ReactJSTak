import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { IoIosCall } from "react-icons/io";
import { HiMenu, HiX } from "react-icons/hi";

const NaveBar = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  return (
    <div className="border-b border-gray-100">
      <div className="flex justify-between items-center px-4 sm:px-5 py-3 sm:py-4">
        <div className="px-2 sm:px-8 py-2 sm:py-4">
          <img src="/images/image1.png" className="h-8 sm:h-10 w-auto" />
        </div>

        <div className="hidden lg:flex gap-8 items-center font-medium">
          <Link
            to="/"
            className={`relative pb-1 hover:text-gray-700 transition ${
              isActive("/") ? "text-yellow-400" : "text-black"
            }`}
          >
            Home
            {isActive("/") && (
              <span className="absolute left-0 bottom-0 w-full h-[2px] bg-yellow-400 rounded-full"></span>
            )}
          </Link>

          <Link
            to="/support"
            className={`relative pb-1 hover:text-gray-700 transition ${
              isActive("/support") ? "text-yellow-400" : "text-black"
            }`}
          >
            Support
            {isActive("/support") && (
              <span className="absolute left-0 bottom-0 w-full h-[2px] bg-yellow-400 rounded-full"></span>
            )}
          </Link>

          <Link
            to="/attach-taxi"
            className={`relative pb-1 hover:text-gray-700 transition ${
              isActive("/attach-taxi") ? "text-yellow-400" : "text-black"
            }`}
          >
            Attach Taxi
            {isActive("/attach-taxi") && (
              <span className="absolute left-0 bottom-0 w-full h-[2px] bg-yellow-400 rounded-full"></span>
            )}
          </Link>

          <a
            href="tel:+919101110100"
            className="bg-gray-900 text-white px-4 py-2 flex items-center gap-2 rounded-md hover:bg-gray-800 transition"
          >
            <IoIosCall /> +91-9101110100
          </a>

          <Link
            to="/corporate"
            className="bg-yellow-400 text-black px-4 py-2 rounded-md font-semibold hover:bg-yellow-500 transition"
          >
            Corporate Taxi
          </Link>
        </div>

        <div className="flex lg:hidden items-center gap-3">
          <a
            href="tel:+919101110100"
            className="bg-gray-900 text-white p-2 rounded-md hover:bg-gray-800 transition"
          >
            <IoIosCall className="text-xl" />
          </a>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-gray-900 text-2xl p-2 hover:bg-gray-100 rounded-md transition"
          >
            {isMenuOpen ? <HiX /> : <HiMenu />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      <div className={`fixed top-0 right-0 h-full w-72 bg-white shadow-2xl z-50 transform transition-transform duration-300 lg:hidden ${
        isMenuOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex justify-between items-center p-4 border-b border-gray-200">
          <img src="/images/image1.png" className="h-8 w-auto" />
          <button
            onClick={() => setIsMenuOpen(false)}
            className="text-gray-900 text-2xl p-2 hover:bg-gray-100 rounded-md transition"
          >
            <HiX />
          </button>
        </div>

        <div className="flex flex-col p-4 space-y-3">
          <Link
            to="/"
            onClick={() => setIsMenuOpen(false)}
            className={`py-3 px-4 rounded-md transition ${
              isActive("/")
                ? "bg-yellow-400 text-black font-semibold"
                : "text-black hover:bg-gray-100"
            }`}
          >
            Home
          </Link>

          <Link
            to="/support"
            onClick={() => setIsMenuOpen(false)}
            className={`py-3 px-4 rounded-md transition ${
              isActive("/support")
                ? "bg-yellow-400 text-black font-semibold"
                : "text-black hover:bg-gray-100"
            }`}
          >
            Support
          </Link>

          <Link
            to="/attach-taxi"
            onClick={() => setIsMenuOpen(false)}
            className={`py-3 px-4 rounded-md transition ${
              isActive("/attach-taxi")
                ? "bg-yellow-400 text-black font-semibold"
                : "text-black hover:bg-gray-100"
            }`}
          >
            Attach Taxi
          </Link>

          <Link
            to="/corporate"
            onClick={() => setIsMenuOpen(false)}
            className="bg-yellow-400 text-black px-4 py-3 rounded-md font-semibold hover:bg-yellow-500 transition text-center"
          >
            Corporate Taxi
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NaveBar;
