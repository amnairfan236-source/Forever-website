import React from "react";

const Navbar = ({ setToken }) => {
  return (
    <div className="flex items-center justify-between py-3 px-[4%] bg-white">
      <div>
        <p className="text-xl font-bold tracking-wide">FOREVER</p>
        <p className="text-xs font-semibold text-pink-700 tracking-widest">ADMIN PANEL</p>
      </div>
      <button
        onClick={() => setToken("")}
        className="bg-gray-700 hover:bg-black text-white px-5 py-2 rounded-full text-xs sm:text-sm cursor-pointer"
      >
        Logout
      </button>
    </div>
  );
};

export default Navbar;