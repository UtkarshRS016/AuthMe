import React, { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProtected = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5000/api/protected", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setMessage(res.data.message + " - Welcome " + localStorage.getItem("username"));
      } catch (err) {
        console.log(err);
        setMessage("Access denied. Please log in.");
      }
    };

    fetchProtected();
  }, []);

  return (
    <div className="flex items-center justify-center min-h-[600px] bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md text-center">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4">Dashboard</h3>
        <p className="text-gray-600">{message}</p>
      </div>
    </div>
  );
}

export default Dashboard;
