import React, { useState, useEffect } from "react";
import axiosInstance from "../../services/api";

const ConsignorConsigneeForm = ({ consignor, onClose }) => {
  const [name, setName] = useState("");
  const [gstNo, setGstNo] = useState("");

  useEffect(() => {
    if (consignor) {
      setName(consignor.name);
      setGstNo(consignor.gst_no);
    } else {
      setName("");
      setGstNo("");
    }
  }, [consignor]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (consignor) {
        await axiosInstance.put(`/client/v1/consignor-consignee/${consignor.id}/`, {
          name,
          gst_no: gstNo,
        });
      } else {
        await axiosInstance.post("/client/v1/consignor-consignee/", {
          name,
          gst_no: gstNo,
        });
      }
      onClose();
    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="bg-white p-6 shadow rounded-lg max-w-md mx-auto">
      <h2 className="text-lg font-semibold mb-4">
        {consignor ? "Edit Consignor/Consignee" : "Add Consignor/Consignee"}
      </h2>
      <form onSubmit={handleSubmit}>
        <input
          className="border p-2 mb-3 w-full"
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          className="border p-2 mb-3 w-full"
          type="text"
          placeholder="GST Number"
          value={gstNo}
          onChange={(e) => setGstNo(e.target.value)}
          required
        />
        <div className="flex justify-end gap-3">
          <button type="button" onClick={onClose} className="bg-gray-300 px-4 py-2 rounded">
            Cancel
          </button>
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
            {consignor ? "Update" : "Add"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ConsignorConsigneeForm;
