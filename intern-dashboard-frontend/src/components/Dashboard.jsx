import React from "react";
import { Card } from "./Card";
import { FaBox, FaShoppingCart, FaUsers } from "react-icons/fa";
import { dataLine, dataBar } from "../assets/ChartData";
import { Line, Bar } from "react-chartjs-2";
import { Chart as ChartJS, LineElement, BarElement, CategoryScale, LinearScale, PointElement } from "chart.js";
import DashboardHeader from "./DashboardHeader"; // import the header

ChartJS.register(LineElement, BarElement, CategoryScale, LinearScale, PointElement);

const Dashboard = ({ email, setEmail, phone, setPhone, address, setAddress }) => {
  return (
    <div className="grow p-8">
      {/* Show the uploaded header at the top */}
      <DashboardHeader />

      <h2 className="text-2xl mb-4">Dashboard</h2>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card icon={<FaShoppingCart />} title="Orders" value="120" />
        <Card icon={<FaBox />} title="Products" value="150" />
        <Card icon={<FaUsers />} title="Users" value="140" />
        <Card icon={<FaShoppingCart />} title="Settings" value="12" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        <div className="bg-white p-4 dark:bg-gray-800 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4">Sales Data</h3>
          <Line data={dataLine} />
        </div>
        <div className="bg-white p-4 dark:bg-gray-800 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4">Products Data</h3>
          <Bar data={dataBar} />
        </div>
      </div>

      {/* Footer Editing Section */}
      <div className="bg-gray-100 dark:bg-gray-900 p-6 rounded-lg shadow-md">
        <h3 className="text-2xl font-bold mb-4">Edit Footer Contact Info</h3>
        <div className="space-y-4">
          <div>
            <label className="block font-semibold">Email:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border p-2 w-full rounded"
            />
          </div>
          <div>
            <label className="block font-semibold">Phone:</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="border p-2 w-full rounded"
            />
          </div>
          <div>
            <label className="block font-semibold">Address:</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="border p-2 w-full rounded"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
