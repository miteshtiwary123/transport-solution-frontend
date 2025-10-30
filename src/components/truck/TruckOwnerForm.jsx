import React, { useState, useEffect } from "react";
import axiosInstance from "../../services/api";

const TruckOwnerForm = ({ owner, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    aadhar_no: "",
    pan_no: "",
    gst_no: "",
    address: "",
    bank_account_no: "",
    ifsc: "",
    bank_name: "",
  });

  useEffect(() => {
    if (owner) {
      setFormData({
        name: owner.name || "",
        mobile: owner.mobile || "",
        aadhar_no: owner.aadhar_no || "",
        pan_no: owner.pan_no || "",
        gst_no: owner.gst_no || "",
        address: owner.address || "",
        bank_account_no: owner.bank_account_no || "",
        ifsc: owner.ifsc || "",
        bank_name: owner.bank_name || "",
      });
    } else {
      setFormData({
        name: "",
        mobile: "",
        aadhar_no: "",
        pan_no: "",
        gst_no: "",
        address: "",
        bank_account_no: "",
        ifsc: "",
        bank_name: "",
      });
    }
  }, [owner]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (owner) {
        await axiosInstance.put(`/truck/v1/truck-owners/${owner.id}/`, formData);
      } else {
        await axiosInstance.post("/truck/v1/truck-owners/", formData);
      }
      onClose();
    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="bg-white p-6 shadow rounded-lg max-w-xl mx-auto">
      <h2 className="text-lg font-semibold mb-4">
        {owner ? "Edit Truck Owner" : "Add Truck Owner"}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          className="border p-2 w-full"
          type="text"
          name="name"
          placeholder="Owner Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          className="border p-2 w-full"
          type="text"
          name="mobile"
          placeholder="Mobile Number"
          value={formData.mobile}
          onChange={handleChange}
          required
        />
        <input
          className="border p-2 w-full"
          type="text"
          name="aadhar_no"
          placeholder="Aadhar Number"
          value={formData.aadhar_no}
          onChange={handleChange}
        />
        <input
          className="border p-2 w-full"
          type="text"
          name="pan_no"
          placeholder="PAN Number"
          value={formData.pan_no}
          onChange={handleChange}
        />
        <input
          className="border p-2 w-full"
          type="text"
          name="gst_no"
          placeholder="GST Number"
          value={formData.gst_no}
          onChange={handleChange}
        />
        <textarea
          className="border p-2 w-full"
          name="address"
          placeholder="Address"
          value={formData.address}
          onChange={handleChange}
        />
        <input
          className="border p-2 w-full"
          type="text"
          name="bank_account_no"
          placeholder="Bank Account Number"
          value={formData.bank_account_no}
          onChange={handleChange}
        />
        <input
          className="border p-2 w-full"
          type="text"
          name="ifsc"
          placeholder="IFSC Code"
          value={formData.ifsc}
          onChange={handleChange}
        />
        <input
          className="border p-2 w-full"
          type="text"
          name="bank_name"
          placeholder="Bank Name"
          value={formData.bank_name}
          onChange={handleChange}
        />

        <div className="flex justify-end gap-3 mt-2">
          <button
            type="button"
            onClick={onClose}
            className="bg-gray-300 text-gray-700 px-4 py-2 rounded"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            {owner ? "Update" : "Add"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default TruckOwnerForm;
