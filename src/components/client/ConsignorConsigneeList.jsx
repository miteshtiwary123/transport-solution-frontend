import React, { useEffect, useState } from "react";
import axiosInstance from "../../services/api";
import ConsignorConsigneeForm from "./ConsignorConsigneeForm";

const ConsignorConsigneeList = () => {
  const [consignors, setConsignors] = useState([]);
  const [selectedConsignor, setSelectedConsignor] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const fetchConsignors = async () => {
    try {
      const res = await axiosInstance.get("/client/v1/consignor-consignee/");
      setConsignors(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchConsignors();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this entry?")) return;
    try {
      await axiosInstance.delete(`/client/v1/consignor-consignee/${id}/`);
      fetchConsignors();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (consignor) => {
    setSelectedConsignor(consignor);
    setShowForm(true);
  };

  const handleAdd = () => {
    setSelectedConsignor(null);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    fetchConsignors();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Consignor / Consignee</h2>
        <button onClick={handleAdd} className="bg-blue-600 text-white px-4 py-2 rounded">
          + Add
        </button>
      </div>

      {showForm ? (
        <ConsignorConsigneeForm consignor={selectedConsignor} onClose={handleFormClose} />
      ) : (
        <table className="w-full bg-white shadow rounded-lg">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-3">Name</th>
              <th className="p-3">GST No</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {consignors.map((item) => (
              <tr key={item.id} className="border-b hover:bg-gray-50">
                <td className="p-3">{item.name}</td>
                <td className="p-3">{item.gst_no}</td>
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

export default ConsignorConsigneeList;
