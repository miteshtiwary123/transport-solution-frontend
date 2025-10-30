// src/components/TruckForm.jsx
import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axiosInstance from "../../services/api";


const TruckForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [owners, setOwners] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [formData, setFormData] = useState({
    truck_number: "",
    loading_weight: "",
    truck_type: "",
    rc_image: null,
    insurance_expiry_date: "",
    puc_expiry_date: "",
    fitness_expiry_date: "",
    tax_expiry_date: "",
    permit_expiry_date: "",
    next_service_due_date: "",
    owner: "",
    driver: ""
  });

  useEffect(() => {
    fetchOwnersAndDrivers();
    if (id) fetchTruckData();
  }, [id]);

  const fetchOwnersAndDrivers = async () => {
    try {
      const [ownersRes, driversRes] = await Promise.all([
        axiosInstance.get("truck/v1/truck-owners/"),
        axiosInstance.get("truck/v1/truck-drivers/"),
      ]);
      setOwners(ownersRes.data);
      setDrivers(driversRes.data);
    } catch (err) {
      console.error("Failed to load related data", err);
    }
  };

  const fetchTruckData = async () => {
    try {
      const res = await axiosInstance.get(`truck/v1/${id}/`);
      const data = res.data;

      // If rc_image exists, store its URL separately for preview
      setFormData({
        truck_number: data.truck_number || "",
        loading_weight: data.loading_weight || "",
        truck_type: data.truck_type || "",
        rc_image: null, // file input should be null
        rc_image_url: data.rc_image ? `${import.meta.env.VITE_API_BASE_URL}${data.rc_image}` : "",
        insurance_expiry_date: data.insurance_expiry_date || "",
        puc_expiry_date: data.puc_expiry_date || "",
        fitness_expiry_date: data.fitness_expiry_date || "",
        tax_expiry_date: data.tax_expiry_date || "",
        permit_expiry_date: data.permit_expiry_date || "",
        next_service_due_date: data.next_service_due_date || "",
        owner: data.owner || "",
        driver: data.driver || "",
        is_active: data.is_active ?? true,
      });
    } catch (error) {
      console.error("Failed to fetch truck details", error);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === "file") {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();

      // Append all form data to FormData
      for (let key in formData) {
        if (key === "rc_image_url") continue; // skip preview URL
        if (formData[key] !== null && formData[key] !== "") {
          data.append(key, formData[key]);
        }
      }

      if (id) {
        await axiosInstance.put(`truck/v1/${id}/`, data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        alert("Truck updated successfully!");
      } else {
        await axiosInstance.post("truck/v1/", data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        alert("Truck added successfully!");
      }

      navigate("/trucks");
    } catch (error) {
      console.error(error);
      alert("Failed to save truck");
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow max-w-2xl mx-auto">
      <h2 className="text-xl font-bold mb-4">{id ? "Edit Truck" : "Add New Truck"}</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-medium">Truck Number</label>
          <input
            type="text"
            name="truck_number"
            value={formData.truck_number}
            onChange={handleChange}
            required
            className="border rounded px-3 py-2 w-full"
          />
        </div>

        <div>
          <label className="block font-medium">Loading Weight (tons)</label>
          <input
            type="number"
            step="0.01"
            name="loading_weight"
            value={formData.loading_weight}
            onChange={handleChange}
            className="border rounded px-3 py-2 w-full"
          />
        </div>

        <div>
          <label className="block font-medium">Truck Type</label>
          <select
            name="truck_type"
            value={formData.truck_type}
            onChange={handleChange}
            className="border rounded px-3 py-2 w-full"
          >
            <option value="">Select Type</option>
            <option value="Container">Container</option>
            <option value="Flat-bed">Flat-bed</option>
            <option value="Dala Body">Dala Body</option>
          </select>
        </div>

        <div>
          <label className="block font-medium mb-1">RC Image</label>

          <div
            className={`border-2 border-dashed rounded-lg p-4 flex flex-col items-center justify-center text-gray-500 hover:border-blue-400 transition relative`}
          >
            {/* Image Preview */}
            {(formData.rc_image || formData.rc_image_url) ? (
              <div className="relative w-full flex justify-center">
                <img
                  src={
                    formData.rc_image
                      ? URL.createObjectURL(formData.rc_image)
                      : formData.rc_image_url
                  }
                  alt="RC Preview"
                  className="rounded-md w-48 h-48 object-contain border shadow-sm"
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setFormData({ ...formData, rc_image: null, rc_image_url: "" })
                  }}
                  className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 z-10"
                >
                  ✕
                </button>
              </div>
            ) : (
              <>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-10 w-10 text-gray-400 mb-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M7 16V4m0 12a4 4 0 008 0m0 0V4m0 12a4 4 0 01-8 0M7 8h10"
                  />
                </svg>
                <p className="text-sm">
                  <span className="text-blue-600 font-semibold">Click to upload</span> or drag & drop
                </p>
                <p className="text-xs text-gray-400 mt-1">PNG or JPG (max 5MB)</p>
              </>
            )}

            <input
              type="file"
              name="rc_image"
              accept="image/*"
              onChange={handleChange}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
          </div>

          {(formData.rc_image || formData.rc_image_url) && (
            <p className="text-sm text-gray-600 mt-2 truncate">
              {formData.rc_image ? formData.rc_image.name : "Existing image"}
            </p>
          )}
        </div>

        {/* Expiry Dates */}
        {[
          { label: "Insurance Expiry Date", name: "insurance_expiry_date" },
          { label: "PUC Expiry Date", name: "puc_expiry_date" },
          { label: "Fitness Expiry Date", name: "fitness_expiry_date" },
          { label: "Tax Expiry Date", name: "tax_expiry_date" },
          { label: "Permit Expiry Date", name: "permit_expiry_date" },
          { label: "Next Service Due Date", name: "next_service_due_date" },
        ].map((field) => (
          <div key={field.name}>
            <label className="block font-medium">{field.label}</label>
            <input
              type="date"
              name={field.name}
              value={formData[field.name]}
              onChange={handleChange}
              className="border rounded px-3 py-2 w-full"
            />
          </div>
        ))}

        <div>
          <label className="block font-medium">Owner</label>
          <select
            name="owner"
            value={formData.owner}
            onChange={handleChange}
            required
            className="border rounded px-3 py-2 w-full"
          >
            <option value="">Select Owner</option>
            {owners.map((o) => (
              <option key={o.id} value={o.id}>
                {o.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block font-medium">Driver</label>
          <select
            name="driver"
            value={formData.driver || ""}
            onChange={handleChange}
            className="border rounded px-3 py-2 w-full"
          >
            <option value="">Select Driver</option>
            {drivers.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name} ({d.license_number})
              </option>
            ))}
          </select>
        </div>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate("/trucks")}
            className="px-4 py-2 rounded border text-gray-600 hover:bg-gray-100"
          >
            Cancel
          </button>
          <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            {id ? "Update" : "Save"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default TruckForm;
