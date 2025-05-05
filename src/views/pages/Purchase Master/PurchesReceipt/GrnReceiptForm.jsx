import { Button } from "antd";
import React, { useState } from "react";

const GrnReceiptForm = () => {
  const [formData, setFormData] = useState({
    poNumber: "",
    receivedDate: "",
    qcRemarks: "",
    status: "Draft",
  });

  const [itemList, setItemList] = useState([
    {
      id: 1,
      item: "Cement",
      orderedQty: 100,
      receivedQty: "",
      acceptedQty: "",
      rejectedQty: "",
    },
  ]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleItemChange = (index, field, value) => {
    const updatedItems = [...itemList];
    updatedItems[index][field] = value;
    setItemList(updatedItems);
  };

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
            margin-bottom: 1.5rem;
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
          .form-group {
            margin-bottom: 1.5rem;
          }
          .form-label {
            font-weight: 500;
            color: #333;
            margin-bottom: 0.5rem;
            display: block;
          }
          .form-control, .form-select, textarea.form-control {
            font-size: 0.95rem;
            border-radius: 6px;
            border: 1px solid #ced4da;
            padding: 8px 12px;
            width: 100%;
          }
          .form-control:focus, .form-select:focus, textarea.form-control:focus {
            border-color: #007bff;
            box-shadow: 0 0 5px rgba(0,123,255,0.3);
            outline: none;
          }
          textarea.form-control {
            resize: vertical;
            min-height: 80px;
          }
          .submit-btn {
            background: #28a745;
            border: none;
            color: white;
            padding: 8px 16px;
            border-radius: 6px;
            font-size: 0.9rem;
            transition: background 0.3s ease;
          }
          .submit-btn:hover {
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
        <h2>GRN Entry</h2>
        <div className="table-responsive rounded">
          <div className="container-fluid">
            <div className="table-scroll-container">
              <table className="table table-striped">
                <tbody>
                  <tr>
                    <td><strong>GRN Number</strong></td>
                    <td>Auto Generated</td>
                    <td><strong>PO Number</strong></td>
                    <td>
                      <select
                        name="poNumber"
                        value={formData.poNumber}
                        onChange={handleChange}
                        className="form-select"
                      >
                        <option value="">Select PO</option>
                        <option value="PO-1001">PO-1001</option>
                        <option value="PO-1002">PO-1002</option>
                      </select>
                    </td>
                  </tr>
                  <tr>
                    <td><strong>Supplier</strong></td>
                    <td>Auto Based on PO</td>
                    <td><strong>Received Date</strong></td>
                    <td>
                      <input
                        type="date"
                        name="receivedDate"
                        value={formData.receivedDate}
                        onChange={handleChange}
                        className="form-control"
                      />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <h3>Item List</h3>
        <div className="table-responsive rounded">
          <div className="container-fluid">
            <div className="table-scroll-container">
              <table className="table table-striped">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Ordered Qty</th>
                    <th>Received Qty</th>
                    <th>Accepted Qty</th>
                    <th>Rejected Qty</th>
                  </tr>
                </thead>
                <tbody>
                  {itemList.map((item, index) => (
                    <tr key={item.id}>
                      <td>{item.item}</td>
                      <td>{item.orderedQty}</td>
                      <td>
                        <input
                          type="number"
                          value={item.receivedQty}
                          onChange={(e) => handleItemChange(index, "receivedQty", e.target.value)}
                          className="form-control"
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          value={item.acceptedQty}
                          onChange={(e) => handleItemChange(index, "acceptedQty", e.target.value)}
                          className="form-control"
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          value={item.rejectedQty}
                          onChange={(e) => handleItemChange(index, "rejectedQty", e.target.value)}
                          className="form-control"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label"><strong>QC Remarks:</strong></label>
          <textarea
            name="qcRemarks"
            value={formData.qcRemarks}
            onChange={handleChange}
            rows={3}
            className="form-control"
          />
        </div>

        <div className="form-group">
          <label className="form-label"><strong>Status:</strong></label>
          <select
            value={formData.status}
            onChange={(e) => setFormData((prev) => ({ ...prev, status: e.target.value }))}
            className="form-select"
          >
            <option value="Draft">Draft</option>
            <option value="Approved">Approved</option>
          </select>
        </div>

        <div className="d-flex justify-content-end gap-3">
          <Button type="primary" className="submit-btn">
            Submit
          </Button>
        </div>
      </div>
    </div>
  );
};

export default GrnReceiptForm;