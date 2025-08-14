import React, { useState, useEffect } from "react";
import { FaBox, FaCog, FaShoppingCart, FaTachometerAlt,  FaUsers } from "react-icons/fa";
import UploadWidget from "./UploadWidget";

export const Header = () => {
  // State for admin editable header
  const [title, setTitle] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  // Fetch saved header from backend
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("http://localhost:5000/api/components/header");
        const data = await res.json();
        setTitle(data?.title || "");
        setImageUrl(data?.imageUrl || "");
      } catch (e) {
        console.error("Failed to fetch header:", e);
      }
    })();
  }, []);

  // Save header to backend
  const handleSave = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/components/header", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, imageUrl }),
      });
      const data = await res.json();
      alert(data?.message || "Saved!");
    } catch (e) {
      console.error(e);
      alert("Save failed. See console.");
    }
  };

  return (
    <div className="bg-gray-100 text-gray-900 h-screen px-4 fixed w-16 md:w-64 border-r border-gray-300 dark:border-gray-600 dark:bg-gray-900 dark:text-white overflow-auto">
      
      {/* Logo / Site Title */}
      <h1 className="text-3xl font-bold md:block mt-3 text-center italic ">Turbo Cart</h1>

      {/* Admin Editable Header Section */}
      <div className="my-5 p-2 border rounded-lg bg-white dark:bg-gray-800">
        <h2 className="text-lg font-semibold mb-2">Header Settings</h2>

        <div className="space-y-2">
          <label className="block text-sm font-medium">Header Title</label>
          <input
            className="w-full border rounded-xl px-3 py-2 dark:bg-gray-700 dark:text-white"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter header title"
          />
        </div>

        <div className="space-y-2 mt-2">
          <label className="block text-sm font-medium">Header Image</label>
          <UploadWidget onUpload={setImageUrl} />
          {imageUrl && (
            <div className="mt-2">
              <p className="text-xs text-gray-600 dark:text-gray-300 break-all">{imageUrl}</p>
              <img
                src={imageUrl}
                alt="Header preview"
                className="mt-2 w-full max-h-40 object-cover rounded-xl border"
              />
            </div>
          )}
        </div>

        <button
          onClick={handleSave}
          className="mt-3 px-4 py-2 rounded-xl bg-black text-white hover:bg-blue-600"
        >
          Save Header
        </button>
      </div>

      {/* Sidebar Menu */}
      <ul className="flex flex-col mt-5 text-xl">
        <li className="flex items-center py-3 px-2 space-x-4 hover:rounded hover:cursor-pointer hover:bg-blue-600 hover:text-white">
          <FaTachometerAlt />
          <span className="hidden md:inline">Dashboard</span>
        </li>
        <li className="flex items-center py-3 px-2 space-x-4 hover:rounded hover:cursor-pointer hover:bg-blue-600 hover:text-white">
          <FaShoppingCart />
          <span className="hidden md:inline">Orders</span>
        </li>
        <li className="flex items-center py-3 px-2 space-x-4 hover:rounded hover:cursor-pointer hover:bg-blue-600 hover:text-white">
          <FaUsers />
          <span className="hidden md:inline">Users</span>
        </li>
        <li className="flex items-center py-3 px-2 space-x-4 hover:rounded hover:cursor-pointer hover:bg-blue-600 hover:text-white">
          <FaBox />
          <span className="hidden md:inline">Products</span>
        </li>
        <li className="flex items-center py-3 px-2 space-x-4 hover:rounded hover:cursor-pointer hover:bg-blue-600 hover:text-white">
          <FaCog />
          <span className="hidden md:inline">Settings</span>
        </li>
      </ul>

      
    </div>
  );
};

export default Header;
