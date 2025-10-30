import React, { useState, useEffect } from "react";
import axiosInstance from "../../services/api";

const TruckDriverForm = ({ driver, onClose }) => {
  const [formData, setFormData] = useState({
    driver_photo: null,
    driver_photo_url: "",
    name: "",
    mobile: "",
    license_number: "",
    aadhar_no: "",
    dl_image: null,
    dl_image_url: "",
    dob: "",
    licence_expiry_date: "",
  });

  useEffect(() => {
    if (driver) {
      setFormData({
        driver_photo: null,
        driver_photo_url: driver.driver_photo ? `${import.meta.env.VITE_API_BASE_URL}${driver.driver_photo}` : "",
        name: driver.name || "",
        mobile: driver.mobile || "",
        license_number: driver.license_number || "",
        aadhar_no: driver.aadhar_no || "",
        dl_image: null,
        dl_image_url: driver.dl_image ? `${import.meta.env.VITE_API_BASE_URL}${driver.dl_image}` : "",
        dob: driver.dob || "",
        licence_expiry_date: driver.licence_expiry_date || "",
      });
    }
  }, [driver]);

  const handleChange = (e) => {
    const { name, type, files, value } = e.target;
    if (type === "file") {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      for (let key in formData) {
        if (key.endsWith("_url")) continue; // skip preview URLs
        if (formData[key] !== null && formData[key] !== "") {
          data.append(key, formData[key]);
        }
      }

      if (driver) {
        await axiosInstance.put(`/truck/v1/truck-drivers/${driver.id}/`, data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        await axiosInstance.post("/truck/v1/truck-drivers/", data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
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
        {driver ? "Edit Truck Driver" : "Add Truck Driver"}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Driver Photo */}
        <div>
          <label className="block font-medium mb-1">Driver Photo</label>
          <div className="border-2 border-dashed rounded-lg p-4 flex flex-col items-center justify-center text-gray-500 hover:border-blue-400 transition relative">
            {(formData.driver_photo || formData.driver_photo_url) ? (
              <div className="relative w-full flex justify-center">
                <img
                  src={formData.driver_photo ? URL.createObjectURL(formData.driver_photo) : formData.driver_photo_url}
                  alt="Driver"
                  className="w-32 h-32 object-contain rounded shadow-sm"
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setFormData({ ...formData, driver_photo: null, driver_photo_url: "" });
                  }}
                  className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 z-10"
                >
                  ✕
                </button>
              </div>
            ) : (
              <p className="text-sm text-gray-400">Click to upload</p>
            )}
            <input
              type="file"
              name="driver_photo"
              accept="image/*"
              onChange={handleChange}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
          </div>
        </div>

        {/* Basic Info */}
        <input
          className="border p-2 w-full"
          type="text"
          placeholder="Driver Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          className="border p-2 w-full"
          type="text"
          placeholder="Mobile Number"
          name="mobile"
          value={formData.mobile}
          onChange={handleChange}
          required
        />
        <input
          className="border p-2 w-full"
          type="text"
          placeholder="License Number"
          name="license_number"
          value={formData.license_number}
          onChange={handleChange}
          required
        />
        <input
          className="border p-2 w-full"
          type="text"
          placeholder="Aadhar Number"
          name="aadhar_no"
          value={formData.aadhar_no}
          onChange={handleChange}
        />

        {/* DL Image */}
        <div>
          <label className="block font-medium mb-1">DL Image</label>
          <div className="border-2 border-dashed rounded-lg p-4 flex flex-col items-center justify-center text-gray-500 hover:border-blue-400 transition relative">
            {(formData.dl_image || formData.dl_image_url) ? (
              <div className="relative w-full flex justify-center">
                <img
                  src={formData.dl_image ? URL.createObjectURL(formData.dl_image) : formData.dl_image_url}
                  alt="DL"
                  className="w-32 h-32 object-contain rounded shadow-sm"
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setFormData({ ...formData, dl_image: null, dl_image_url: "" });
                  }}
                  className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 z-10"
                >
                  ✕
                </button>
              </div>
            ) : (
              <p className="text-sm text-gray-400">Click to upload</p>
            )}
            <input
              type="file"
              name="dl_image"
              accept="image/*,application/pdf"
              onChange={handleChange}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
          </div>
        </div>

        {/* Dates */}
        <input
          className="border p-2 w-full"
          type="date"
          placeholder="Date of Birth"
          name="dob"
          value={formData.dob}
          onChange={handleChange}
        />
        <input
          className="border p-2 w-full"
          type="date"
          placeholder="Licence Expiry Date"
          name="licence_expiry_date"
          value={formData.licence_expiry_date}
          onChange={handleChange}
        />

        {/* Buttons */}
        <div className="flex justify-end gap-3">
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
            {driver ? "Update" : "Add"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default TruckDriverForm;
