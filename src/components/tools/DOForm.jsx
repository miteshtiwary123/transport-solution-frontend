import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axiosInstance from "../../services/api";

const DOForm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const previousData = location.state?.formData;

  const [trucks, setTrucks] = useState([]);
  const [consignors, setConsignors] = useState([]);
  const [formData, setFormData] = useState({
    builty_number: "",
    truck: "",
    material: "",
    consignor: "",
    consignee: "",
    weight: "", // store only number
  });

  const materialOptions = ["Sponge", "Steel", "Sand", "Gravel"];

  useEffect(() => {
    fetchTrucksAndConsignors();
    if (previousData) {
      // Remove "MT" suffix if present in previous data
      const prevWeight = previousData.weight?.replace(" MT", "") || "";
      setFormData({ ...previousData, weight: prevWeight });
    }
  }, [previousData]);

  const fetchTrucksAndConsignors = async () => {
    try {
      const [trucksRes, consignorsRes] = await Promise.all([
        axiosInstance.get("/truck/v1/"),
        axiosInstance.get("/client/v1/consignor-consignee/"),
      ]);
      setTrucks(trucksRes.data);
      setConsignors(consignorsRes.data);
    } catch (err) {
      console.error("Failed to fetch data", err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    // Allow only numbers for weight
    if (name === "truck") {
    // Find the selected truck object
    const selectedTruck = trucks.find((t) => t.id === parseInt(value));
    // Set formData with truck and weight
    setFormData({
      ...formData,
      truck: value,
      weight: selectedTruck?.loading_weight?.toString() || "", // convert to string
    });
  } else if (name === "weight") {
    // Allow only numbers for weight
    const numericValue = value.replace(/\D/g, "");
    setFormData({ ...formData, weight: numericValue });
  } else {
    setFormData({ ...formData, [name]: value });
  }
};

  const handleNext = (e) => {
    e.preventDefault();
    // Append MT when navigating to preview
    const dataWithMT = {
      ...formData,
      weight: formData.weight ? `${formData.weight} MT` : "",
    };
    navigate("/tools/do/preview", { state: { formData: dataWithMT } });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow max-w-2xl mx-auto">
      <h2 className="text-xl font-bold mb-4">
        {previousData ? "Edit Loading Slip" : "Create Loading Slip"}
      </h2>
      <form onSubmit={handleNext} className="space-y-4">
        {/* Builty Number */}
        <div>
          <label className="block font-medium">Builty Number</label>
          <input
            type="text"
            name="builty_number"
            value={formData.builty_number}
            onChange={handleChange}
            required
            className="border rounded px-3 py-2 w-full"
          />
        </div>

        {/* Truck */}
        <div>
          <label className="block font-medium">Truck</label>
          <select
            name="truck"
            value={formData.truck}
            onChange={handleChange}
            required
            className="border rounded px-3 py-2 w-full"
          >
            <option value="">Select Truck</option>
            {trucks.map((t) => (
              <option key={t.id} value={t.id}>
                {t.truck_number}
              </option>
            ))}
          </select>
        </div>

        {/* Material */}
        <div>
          <label className="block font-medium">Material</label>
          <select
            name="material"
            value={formData.material}
            onChange={handleChange}
            required
            className="border rounded px-3 py-2 w-full"
          >
            <option value="">Select Material</option>
            {materialOptions.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        {/* Weight */}
        <div>
          <label className="block font-medium">Weight</label>
          <input
            type="text"
            name="weight"
            value={formData.weight}
            onChange={handleChange}
            placeholder="Enter weight"
            required
            className="border rounded px-3 py-2 w-full"
          />
        </div>

        {/* Consignor */}
        <div>
          <label className="block font-medium">Consignor</label>
          <select
            name="consignor"
            value={formData.consignor}
            onChange={handleChange}
            required
            className="border rounded px-3 py-2 w-full"
          >
            <option value="">Select Consignor</option>
            {consignors.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        {/* Consignee */}
        <div>
          <label className="block font-medium">Consignee</label>
          <select
            name="consignee"
            value={formData.consignee}
            onChange={handleChange}
            required
            className="border rounded px-3 py-2 w-full"
          >
            <option value="">Select Consignee</option>
            {consignors.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        {/* Next Button */}
        <div className="flex justify-end gap-3">
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Next
          </button>
        </div>
      </form>
    </div>
  );
};

export default DOForm;
