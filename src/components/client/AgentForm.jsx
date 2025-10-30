import React, { useState, useEffect } from "react";
import axiosInstance from "../../services/api";

const AgentForm = ({ agent, onClose }) => {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");

  useEffect(() => {
    if (agent) {
      setName(agent.name);
      setMobile(agent.mobile);
    } else {
      setName("");
      setMobile("");
    }
  }, [agent]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (agent) {
        await axiosInstance.put(`/client/v1/agent/${agent.id}/`, { name, mobile });
      } else {
        await axiosInstance.post("/client/v1/agent/", { name, mobile });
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
        {agent ? "Edit Agent" : "Add Agent"}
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
          placeholder="Mobile Number"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          required
        />
        <div className="flex justify-end gap-3">
          <button type="button" onClick={onClose} className="bg-gray-300 px-4 py-2 rounded">
            Cancel
          </button>
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
            {agent ? "Update" : "Add"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AgentForm;
