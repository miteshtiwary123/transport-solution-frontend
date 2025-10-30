import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";
import axiosInstance from "../services/api"; // your axios setup

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [counts, setCounts] = useState({
    users: 0,
    trucks: 0,
    drivers: 0,
    owners: 0,
    agents: 0,
    brokers: 0,
  });

  useEffect(() => {
    // Fetch counts from API
    const fetchCounts = async () => {
      try {
        const res = await axiosInstance.get("tools/v1/dashboard/");
        setCounts(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchCounts();
  }, []);

  const cardData = [
    { label: "Users", value: counts.users, color: "bg-blue-500", link: "/users" },
    { label: "Trucks", value: counts.trucks, color: "bg-green-500", link: "/trucks" },
    { label: "Drivers", value: counts.drivers, color: "bg-yellow-500", link: "/truck-drivers" },
    { label: "Owners", value: counts.owners, color: "bg-purple-500", link: "/truck-owners" },
    { label: "Agents", value: counts.agents, color: "bg-indigo-500", link: "/agents" },
    { label: "Brokers", value: counts.brokers, color: "bg-pink-500", link: "/brokers" },
  ];

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">
        Welcome{" "}
        <span className="text-blue-600">{user?.name || user?.mobile}</span>
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
        {cardData.map((card) => (
          <Link key={card.label} to={card.link} className="block">
            <div
              className={`p-6 rounded-lg shadow-md text-white ${card.color} hover:scale-105 transform transition-all cursor-pointer`}
            >
              <h3 className="text-lg font-medium">{card.label}</h3>
              <p className="text-3xl font-bold mt-2">{card.value}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
