import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axiosInstance from "../../services/api";
import jsPDF from "jspdf";

const DOPreview = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { formData } = state || {};

  const [trucks, setTrucks] = useState([]);
  const [consignors, setConsignors] = useState([]);
  const [loading, setLoading] = useState(true);
  const gstNumber = "GSTTEAT12345678";

  useEffect(() => {
    if (!formData) return;

    const fetchData = async () => {
      try {
        const [trucksRes, consignorsRes] = await Promise.all([
          axiosInstance.get("/truck/v1/"),
          axiosInstance.get("/client/v1/consignor-consignee/"),
        ]);
        setTrucks(trucksRes.data);
        setConsignors(consignorsRes.data);
      } catch (err) {
        console.error("Failed to fetch data", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [formData]);

  if (!formData) return <div>No data to preview</div>;
  if (loading) return <div>Loading preview...</div>;

  const truckObj = trucks.find((t) => t.id === parseInt(formData.truck));
  const truckName = truckObj ? truckObj.truck_number : "—";
  const consignorName = consignors.find((c) => c.id === parseInt(formData.consignor))?.name || "—";
  const consigneeName = consignors.find((c) => c.id === parseInt(formData.consignee))?.name || "—";

  const handleEdit = () => {
    navigate("/tools/do", { state: { formData } });
  };

  const handleDownloadPDF = () => {
    const doc = new jsPDF();

    // Header
    doc.setFontSize(22);
    doc.setFont(undefined, "bold");
    doc.text("MANDEEP ROADWAYS", 105, 20, { align: "center" });

    doc.setFontSize(12);
    doc.setFont(undefined, "normal");
    doc.text("SLAG ROAD NEAR HOWRA BRIDGE SAKCHI JAMSHEDPUR PIN 831001", 105, 30, { align: "center" });

    // Draw a line
    doc.setLineWidth(0.5);
    doc.line(15, 35, 195, 35);

    // Builty & GST numbers
    doc.setFontSize(12);
    const leftMargin = 20;
    const rightMargin = 180; // within page width
    doc.setFont(undefined, "bold");
    doc.text(`Builty Number: ${formData.builty_number}`, leftMargin, 50);
    doc.text(`GST Number: ${gstNumber}`, rightMargin - doc.getTextWidth(`GST Number: ${gstNumber}`), 50); // right-align within margin
    doc.setFont(undefined, "normal");

    let y = 65; // start of other details
    const details = [
        // { label: "GR NO "}
        { label: "TRUCK NO", value: truckName },
        { label: "WEIGHT", value: formData.weight },
        { label: "MATERIAL", value: formData.material },
        { label: "CONSIGNOR", value: consignorName },
        { label: "TO", value: consigneeName },
    ];

    // Draw table-like details
    details.forEach((item) => {
        doc.setFont(undefined, "bold");
        doc.text(`${item.label}:`, leftMargin, y);
        doc.setFont(undefined, "normal");
        doc.text(`${item.value}`, leftMargin + 50, y);
        y += 10;
    });

    // Optional: Draw border around details
    doc.setLineWidth(0.3);
    doc.rect(15, 45, 180, y - 45);

    doc.save(`DO_${formData.builty_number}.pdf`);
  };

  const handleShare = () => {
    alert("Share functionality will be implemented later.");
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-center mb-2">MANDEEP ROADWAYS</h2>
      <p className="text-center text-sm mb-6">
        SLAG ROAD NEAR HOWRA BRIDGE SAKCHI JAMSHEDPUR PIN 831001
      </p>

      <div className="bg-gray-100 p-4 rounded space-y-2">
        <div className="flex justify-between">
          <span><strong>Builty Number:</strong> {formData.builty_number}</span>
          <span><strong>GST Number:</strong> {gstNumber}</span>
        </div>
        <div><strong>TRUCK NO:</strong> {truckName}</div>
        <div><strong>WEIGHT:</strong> {formData.weight}</div>
        <div><strong>MATERIAL:</strong> {formData.material}</div>
        <div><strong>CONSIGNOR:</strong> {consignorName}</div>
        <div><strong>TO:</strong> {consigneeName}</div>
      </div>

      <div className="flex justify-end gap-3 mt-6">
        <button
          onClick={handleEdit}
          className="px-4 py-2 bg-yellow-400 text-white rounded hover:bg-yellow-500"
        >
          Edit
        </button>
        <button
          onClick={handleDownloadPDF}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          Download PDF
        </button>
        <button
          onClick={handleShare}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Share
        </button>
      </div>
    </div>
  );
};

export default DOPreview;
