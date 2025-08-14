import React, { useEffect, useState } from "react";

export default function DashboardHeader() {
  const [header, setHeader] = useState({ title: "", imageUrl: "" });

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("http://localhost:5000/api/components/header");
        const data = await res.json();
        setHeader({ title: data.title || "", imageUrl: data.imageUrl || "" });
      } catch (e) {
        console.error(e);
      }
    })();
  }, []);

  if (!header.imageUrl && !header.title) return null;

  return (
    <div className="w-full relative mb-6">
      {header.imageUrl && (
        <img
          src={header.imageUrl}
          alt="Header"
          className="w-full h-48 object-cover rounded-lg"
        />
      )}
      {header.title && (
        <h1 className="absolute top-4 left-6 text-white text-2xl font-bold drop-shadow-lg">
          {header.title}
        </h1>
      )}
    </div>
  );
}
