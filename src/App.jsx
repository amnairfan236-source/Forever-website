import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import List from "./pages/List";
import Add from "./pages/Add";
import Orders from "./pages/Orders";

export const backendUrl =
  import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

const App = () => {
  const [token, setToken] = useState(localStorage.getItem("token") || "");

  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }
  }, [token]);

  return (
    <div className="bg-gray-50 min-h-screen">
      {token === "" ? (
        <Login setToken={setToken} backendUrl={backendUrl} />
      ) : (
        <>
          <Navbar setToken={setToken} />
          <hr className="border-gray-200" />
          <div className="flex w-full">
            <Sidebar />
            <div className="w-[78%] sm:w-[82%] mx-auto my-8 px-4 text-gray-700 text-base">
              <Routes>
                <Route path="/" element={<Navigate to="/list" replace />} />
                <Route path="/list" element={<List token={token} backendUrl={backendUrl} />} />
                <Route path="/add" element={<Add token={token} backendUrl={backendUrl} />} />
                <Route path="/orders" element={<Orders token={token} backendUrl={backendUrl} />} />
              </Routes>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default App;