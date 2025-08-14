import React from "react";

const Footer = ({ email, phone, address }) => {
  return (
    <footer className="bg-gray-800 text-white p-6 mt-auto">
      <h2 className="text-xl font-bold mb-2">Contact Information</h2>
      <p><strong>Email:</strong> {email}</p>
      <p><strong>Phone:</strong> {phone}</p>
      <p><strong>Address:</strong> {address}</p>
    </footer>
  );
};

export default Footer;
