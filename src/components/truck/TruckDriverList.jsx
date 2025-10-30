import React, { useEffect, useState } from "react";
import axiosInstance from "../../services/api";
import TruckDriverForm from "./TruckDriverForm";

const TruckDriverList = () => {
  const [drivers, setDrivers] = useState([]);
  const [selectedDriver, setSelectedDriver] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchDrivers = async () => {
    try {
      const res = await axiosInstance.get("/truck/v1/truck-drivers/");
      setDrivers(res.data);
    } catch (err) {
      console.error("Error fetching drivers", err);
      alert("Failed to load drivers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDrivers();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this driver?")) return;
    try {
      await axiosInstance.delete(`/truck/v1/truck-drivers/${id}/`);
      fetchDrivers();
    } catch (err) {
      console.error(err);
      alert("Failed to delete driver");
    }
  };

  const handleEdit = (driver) => {
    setSelectedDriver(driver);
    setShowForm(true);
  };

  const handleAdd = () => {
    setSelectedDriver(null);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    fetchDrivers();
  };

  if (loading) return <div>Loading drivers...</div>;

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-800">Truck Driver List</h2>
        <button
          onClick={handleAdd}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Add Driver
        </button>
      </div>

      {showForm ? (
        <TruckDriverForm driver={selectedDriver} onClose={handleFormClose} />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border text-sm text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="border p-2">Photo</th>
                <th className="border p-2">Name</th>
                <th className="border p-2">Mobile</th>
                <th className="border p-2">License Number</th>
                <th className="border p-2">Aadhar No</th>
                <th className="border p-2">DOB</th>
                <th className="border p-2">Licence Expiry</th>
                <th className="border p-2 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {drivers.length === 0 ? (
                <tr>
                  <td colSpan="8" className="text-center p-4 text-gray-500">
                    No drivers found.
                  </td>
                </tr>
              ) : (
                drivers.map((driver) => (
                  <tr key={driver.id} className="hover:bg-gray-50">
                    <td className="border p-2 text-center">
                      {driver.driver_photo ? (
                        <img
                          src={`${import.meta.env.VITE_API_BASE_URL}${driver.driver_photo}`}
                          alt="Driver"
                          className="w-16 h-16 object-cover rounded-full mx-auto"
                        />
                      ) : (
                        <span className="text-gray-400 text-xs">No Photo</span>
                      )}
                    </td>
                    <td className="border p-2">{driver.name}</td>
                    <td className="border p-2">{driver.mobile}</td>
                    <td className="border p-2">{driver.license_number}</td>
                    <td className="border p-2">{driver.aadhar_no}</td>
                    <td className="border p-2">{driver.dob}</td>
                    <td className="border p-2">{driver.licence_expiry_date}</td>
                    <td className="border p-2 text-center">
                      <button
                        onClick={() => handleEdit(driver)}
                        className="text-blue-600 hover:underline mr-3"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(driver.id)}
                        className="text-red-600 hover:underline"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default TruckDriverList;
