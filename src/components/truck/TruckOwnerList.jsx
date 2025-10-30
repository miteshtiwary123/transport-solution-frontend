import React, { useEffect, useState } from "react";
import axiosInstance from "../../services/api";
import TruckOwnerForm from "./TruckOwnerForm";

const TruckOwnerList = () => {
  const [owners, setOwners] = useState([]);
  const [selectedOwner, setSelectedOwner] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const fetchOwners = async () => {
    try {
      const res = await axiosInstance.get("/truck/v1/truck-owners/");
      setOwners(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load owners");
    }
  };

  useEffect(() => {
    fetchOwners();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this owner?")) return;
    try {
      await axiosInstance.delete(`/truck/v1/truck-owners/${id}/`);
      fetchOwners();
    } catch (err) {
      console.error(err);
      alert("Failed to delete owner");
    }
  };

  const handleEdit = (owner) => {
    setSelectedOwner(owner);
    setShowForm(true);
  };

  const handleAdd = () => {
    setSelectedOwner(null);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    fetchOwners();
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-800">Truck Owners</h2>
        <button
          onClick={handleAdd}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Add Owner
        </button>
      </div>

      {showForm ? (
        <TruckOwnerForm owner={selectedOwner} onClose={handleFormClose} />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border text-sm text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="border p-2">Name</th>
                <th className="border p-2">Mobile</th>
                <th className="border p-2">Aadhar</th>
                <th className="border p-2">PAN</th>
                <th className="border p-2">GST</th>
                <th className="border p-2">Address</th>
                <th className="border p-2">Bank Account</th>
                <th className="border p-2">IFSC</th>
                <th className="border p-2">Bank Name</th>
                <th className="border p-2 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {owners.length === 0 ? (
                <tr>
                  <td colSpan="10" className="text-center p-4 text-gray-500">
                    No owners found.
                  </td>
                </tr>
              ) : (
                owners.map((owner) => (
                  <tr key={owner.id} className="hover:bg-gray-50">
                    <td className="border p-2">{owner.name}</td>
                    <td className="border p-2">{owner.mobile}</td>
                    <td className="border p-2">{owner.aadhar_no || "—"}</td>
                    <td className="border p-2">{owner.pan_no || "—"}</td>
                    <td className="border p-2">{owner.gst_no || "—"}</td>
                    <td className="border p-2">{owner.address || "—"}</td>
                    <td className="border p-2">{owner.bank_account_no || "—"}</td>
                    <td className="border p-2">{owner.ifsc || "—"}</td>
                    <td className="border p-2">{owner.bank_name || "—"}</td>
                    <td className="border p-2 text-center">
                      <button
                        onClick={() => handleEdit(owner)}
                        className="text-blue-600 hover:underline mr-3"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(owner.id)}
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

export default TruckOwnerList;
