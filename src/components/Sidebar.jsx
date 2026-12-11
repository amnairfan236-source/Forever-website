import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 border border-r-0 border-gray-300 px-3 py-2 rounded-l text-sm ${
      isActive ? "bg-pink-50 border-pink-600 font-medium text-black" : "bg-white text-gray-700"
    }`;

  return (
    <div className="w-[22%] sm:w-[18%] min-h-screen border-r border-gray-300 bg-white">
      <div className="flex flex-col gap-3 pt-6 pl-[12%] pr-2">
        <NavLink className={linkClass} to="/list">
          <span>Products List</span>
        </NavLink>
        <NavLink className={linkClass} to="/add">
          <span>Add Items</span>
        </NavLink>
        <NavLink className={linkClass} to="/orders">
          <span>Orders</span>
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;