import React, { useEffect, useState } from "react";
import axiosInstance from "../../services/api";
import BrokerForm from "./BrokerForm";

const BrokerList = () => {
  const [brokers, setBrokers] = useState([]);
  const [selectedBroker, setSelectedBroker] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const fetchBrokers = async () => {
    try {
      const res = await axiosInstance.get("/client/v1/broker/");
      setBrokers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchBrokers();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this broker?")) return;
    try {
      await axiosInstance.delete(`/client/v1/broker/${id}/`);
      fetchBrokers();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (broker) => {
    setSelectedBroker(broker);
    setShowForm(true);
  };

  const handleAdd = () => {
    setSelectedBroker(null);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    fetchBrokers();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Brokers</h2>
        <button onClick={handleAdd} className="bg-blue-600 text-white px-4 py-2 rounded">
          + Add Broker
        </button>
      </div>

      {showForm ? (
        <BrokerForm broker={selectedBroker} onClose={handleFormClose} />
      ) : (
        <table className="w-full bg-white shadow rounded-lg">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-3">Name</th>
              <th className="p-3">Mobile</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {brokers.map((item) => (
              <tr key={item.id} className="border-b hover:bg-gray-50">
                <td className="p-3">{item.name}</td>
                <td className="p-3">{item.mobile}</td>
                <td className="p-3 text-center space-x-2">
                  <button onClick={() => handleEdit(item)} className="text-blue-600 hover:underline">
                    Edit
                  </button>
                  <button onClick={() => handleDelete(item.id)} className="text-red-600 hover:underline">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default BrokerList;
