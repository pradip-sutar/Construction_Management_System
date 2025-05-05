import React, { useState } from "react";
import { Button } from "antd";
import { useNavigate } from "react-router-dom";

const GrnReceipt = () => {
  const navigate = useNavigate();
  const [grnData, setGrnData] = useState([
    {
      key: "GRN-2025-0001",
      poNumber: "PO-1001",
      invoice: "INV-2025-0001",
      materials: "Cement",
      quantity: 100,
      rate: 300,
      gst: 18,
      cost: 30000,
      grn: "GRN-2025-0001",
      date: "2025-05-02",
    },
    {
      key: "GRN-2025-0002",
      poNumber: "PO-1002",
      invoice: "INV-2025-0002",
      materials: "Steel Bars",
      quantity: 50,
      rate: 500,
      gst: 18,
      cost: 25000,
      grn: "GRN-2025-0002",
      date: "2025-05-03",
    },
  ]);

  return (
    <div className="page-wrapper mt-2">
      <style>
        {`
          .content.container-fluid {
            max-width: 1300px;
            margin: 0 auto;
            padding: 0 15px;
          }
          .table-responsive {
            background: #ffffff;
            border-radius: 12px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
            padding: 1.5rem;
            transition: all 0.3s ease;
          }
          .table-scroll-container {
            max-height: 500px;
            max-width: 100%;
            overflow-x: auto;
            overflow-y: auto;
            position: relative;
          }
          .table {
            width: 100%;
            border-collapse: separate;
            border-spacing: 0;
            border-radius: 10px;
            overflow: hidden;
          }
          .table thead th {
            background: #007bff;
            color: #ffffff;
            font-weight: 600;
            text-transform: uppercase;
            font-size: 0.9rem;
            padding: 12px 16px;
            border-bottom: 2px solid #0056b3;
            position: sticky;
            top: 0;
            z-index: 1;
          }
          .table tbody td {
            padding: 14px 16px;
            font-size: 0.95rem;
            color: #333;
            transition: background 0.2s ease;
            border-bottom: 1px solid #e9ecef;
          }
          .table tbody tr:hover td {
            background: #e6f3ff;
          }
          .add-btn {
            background: #28a745;
            border: none;
            color: white;
            padding: 8px 16px;
            border-radius: 6px;
            font-size: 0.9rem;
            transition: background 0.3s ease;
          }
          .add-btn:hover {
            background: #218838;
          }
          .table-scroll-container::-webkit-scrollbar {
            width: 10px;
            height: 10px;
          }
          .table-scroll-container::-webkit-scrollbar-track {
            background: #f1f1f1;
            border-radius: 5px;
          }
          .table-scroll-container::-webkit-scrollbar-thumb {
            background: #888;
            border-radius: 5px;
          }
          .table-scroll-container::-webkit-scrollbar-thumb:hover {
            background: #555;
          }
        `}
      </style>
      <div className="content container-fluid">
        <div
          className="d-flex m-2"
          style={{ justifyContent: "space-between", alignItems: "center" }}
        >
          <h2>GRN Details</h2>
          <Button
            className="add-btn"
            onClick={() => navigate("/grn-Receipt-form")}
          >
            Add Purches Receipt
          </Button>
        </div>

        <div className="row">
          <div className="col-md-12">
            <div className="table-responsive rounded">
              <div className="container-fluid">
                <div className="table-scroll-container">
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th>PO Number</th>
                        <th>Invoice</th>
                        <th>Materials</th>
                        <th>Quantity</th>
                        <th>Rate</th>
                        <th>GST (%)</th>
                        <th>Cost</th>
                        <th>GRN</th>
                        <th>Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {grnData.map((item) => (
                        <tr key={item.key}>
                          <td>{item.poNumber}</td>
                          <td>{item.invoice}</td>
                          <td>{item.materials}</td>
                          <td>{item.quantity}</td>
                          <td>{item.rate}</td>
                          <td>{item.gst}</td>
                          <td>{item.cost}</td>
                          <td>{item.grn}</td>
                          <td>{item.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GrnReceipt;