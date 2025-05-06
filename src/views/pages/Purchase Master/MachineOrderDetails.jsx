import React, { useState } from "react";
import { Table, Button, message } from "antd";
import { FiDownload, FiMail } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import Breadcrumbs from "../../../components/Breadcrumbs";
import SearchBox from "../../../components/SearchBox";
import { useNavigate } from "react-router-dom";

const MachineOrderDetails = () => {
  const navigate = useNavigate();
  const [machineDetails, setMachineDetails] = useState([
    { key: "Machine Order No.", value: "MO2025-3001" },
    { key: "Order Date", value: "03-May-2025" },
    { key: "Supplier Name", value: "Heavy Equip Co." },
    { key: "Machinery Description", value: "Excavator and Concrete Mixer" },
    {
      key: "Machinery Requirement",
      value: "2 Excavators, 3 Concrete Mixers, 1 Crane",
    },
    { key: "Rental Duration", value: "12 Days" },
    { key: "Start Date", value: "06-May-2025" },
    { key: "End Date", value: "18-May-2025" },
    { key: "Payment Terms", value: "Advance 50%, Balance on completion" },
    { key: "Remarks", value: "Includes operator and fuel" },
    { key: "Status", value: "Approved/Pending" },
  ]);
  const [filteredData, setFilteredData] = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

  const requestSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const sortedData = () => {
    const sorted = filteredData || machineDetails;
    if (!sortConfig.key) return sorted;
    return [...sorted].sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];
      if (typeof aValue === "string") {
        return sortConfig.direction === "asc"
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }
      return sortConfig.direction === "asc" ? aValue - bValue : bValue - aValue;
    });
  };

  const handleSubmit = () => {
    message.success("Machine order submitted successfully!");
  };

  const handleDownload = () => {
    message.info("Download initiated...");
    // Implement download logic here
  };

  const handleWhatsApp = () => {
    message.info("Sharing via WhatsApp...");
    // Implement WhatsApp sharing logic here
  };

  const handleEmail = () => {
    message.info("Preparing email...");
    // Implement email sharing logic here
  };

  const columns = [
    {
      title: "Field",
      dataIndex: "key",
      key: "key",
      width: "30%",
      render: (text) => <strong>{text}</strong>,
      sorter: true,
      onHeaderCell: () => ({
        onClick: () => requestSort("key"),
      }),
    },
    {
      title: "Details",
      dataIndex: "value",
      key: "value",
      sorter: true,
      onHeaderCell: () => ({
        onClick: () => requestSort("value"),
      }),
    },
  ];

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
                    .ant-table {
                        width: 100%;
                        border-collapse: separate;
                        border-spacing: 0;
                        border-radius: 10px;
                        overflow: hidden;
                    }
                    .ant-table-thead > tr > th {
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
                        cursor: pointer;
                    }
                    .ant-table-tbody > tr > td {
                        padding: 14px 16px;
                        font-size: 0.95rem;
                        color: #333;
                        transition: background 0.2s ease;
                        border-bottom: 1px solid #e9ecef;
                    }
                    .ant-table-tbody > tr:hover > td {
                        background: #e6f3ff;
                    }
                    .filter-btn {
                        background: #28a745;
                        border: none;
                        color: white;
                        padding: 8px 16px;
                        border-radius: 6px;
                        font-size: 0.9rem;
                        transition: background 0.3s ease;
                    }
                    .filter-btn:hover {
                        background: #218838;
                    }
                    .ant-modal-content {
                        border-radius: 10px;
                    }
                    .ant-modal-header {
                        background: #007bff;
                        color: white;
                        border-top-left-radius: 10px;
                        border-top-right-radius: 10px;
                        padding: 1rem 1.5rem;
                    }
                    .ant-modal-body {
                        padding: 2rem;
                    }
                    .form-group {
                        margin-bottom: 1.5rem;
                    }
                    .form-control {
                        font-size: 0.95rem;
                        border-radius: 6px;
                    }
                    .form-label {
                        font-weight: 500;
                        color: #333;
                        margin-bottom: 0.5rem;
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
                    .ant-btn-primary {
                        background: #007bff;
                        border-color: #007bff;
                        border-radius: 6px;
                        padding: 8px 16px;
                        font-size: 0.9rem;
                    }
                    .ant-btn-primary:hover {
                        background: #0056b3;
                        border-color: #0056b3;
                    }
                    .ant-btn-default {
                        border-radius: 6px;
                        padding: 8px 16px;
                        font-size: 0.9rem;
                    }
                    .circle-icon {
                        background: #007bff;
                        color: #fff;
                        border-radius: 50%;
                        width: 50px;
                        height: 50px;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        cursor: pointer;
                        box-shadow: 0 4px 8px rgba(0,0,0,0.1);
                        transition: transform 0.2s ease, background 0.3s ease;
                        font-size: 24px;
                    }
                    .circle-icon:hover {
                        transform: scale(1.1);
                    }
                    .circle-icon.download {
                        background: #1890ff;
                    }
                    .circle-icon.whatsapp {
                        background: #25D366;
                    }
                    .circle-icon.email {
                        background: #f5222d;
                    }
                    .action-buttons {
                        display: flex;
                        justify-content: flex-end;
                        gap: 16px;
                        margin-top: 20px;
                    }
                    .icons-section {
                        display: flex;
                        justify-content: center;
                        gap: 30px;
                        margin-top: 30px;
                    }
                `}
      </style>
      <div className="content container-fluid">
        <div className="d-flex justify-content-between">
          <Breadcrumbs
            maintitle="Machine Order Details"
            title="Dashboard"
            subtitle="Machine Order Details"
          />
          <div>
            <div
              onClick={() => navigate(-1)}
              className="btn btn-primary btn-sm waves-effect waves-light text-center"
              style={{ minWidth: "85px" }}
            >
              <i className="fa fa-arrow-left mr-1" /> Back
            </div>
          </div>
        </div>
        <div className="row mb-3">
          <div className="d-flex justify-content-between">
            <SearchBox />
          </div>
        </div>
        <div className="row">
          <div className="col-md-12">
            <div className="table-responsive rounded">
              <div className="container-fluid">
                <div className="table-scroll-container">
                  <Table
                    bordered
                    columns={columns}
                    dataSource={sortedData()}
                    pagination={false}
                    rowKey="key"
                  />
                </div>
                <div className="action-buttons">
                  <Button type="primary" onClick={handleSubmit}>
                    Submit
                  </Button>
                </div>
                <div className="icons-section">
                  <div
                    title="Download"
                    className="circle-icon download"
                    onClick={handleDownload}
                  >
                    <FiDownload />
                  </div>
                  <div
                    title="WhatsApp"
                    className="circle-icon whatsapp"
                    onClick={handleWhatsApp}
                  >
                    <FaWhatsapp />
                  </div>
                  <div
                    title="Email"
                    className="circle-icon email"
                    onClick={handleEmail}
                  >
                    <FiMail />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MachineOrderDetails;