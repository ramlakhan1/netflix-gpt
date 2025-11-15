import React from "react";
import { auth } from "../utils/firbase";
import { signOut } from "firebase/auth";
import { useAuth } from "../authProvider/AuthProvider";

const Header = ({ user }) => {
  const handleLogout = () => {
    signOut(auth).catch((err) => console.error(err));
  };
   const { user } = useAuth();
  return (
    <header className="fixed top-0 left-0 w-full z-20 bg-gradient-to-b from-black/90 to-transparent px-8 py-4 flex items-center justify-between">

      {/* Netflix Logo */}
      <img
        className="w-32"
        src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
        alt="Netflix"
      />

      {user && (
        <div className="flex items-center gap-6">

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6 text-white font-medium">
            <a href="#" className="hover:text-gray-300">Home</a>
            <a href="#" className="hover:text-gray-300">TV Shows</a>
            <a href="#" className="hover:text-gray-300">Movies</a>
            <a href="#" className="hover:text-gray-300">New & Popular</a>
            <a href="#" className="hover:text-gray-300">My List</a>
          </nav>

          {/* User Avatar */}
          <img
            src={user.photoURL || "https://i.ibb.co/0jrqfxZ/default-avatar.png"}
            alt="Profile"
            className="w-10 h-10 rounded-md cursor-pointer"
          />

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="text-white bg-red-600 px-4 py-1 rounded-md hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
