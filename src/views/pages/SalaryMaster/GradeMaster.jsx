import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Avatar_02, Avatar_09 } from "../../../Routes/ImagePath";
import { Space, Table } from "antd";
import Breadcrumbs from "../../../components/Breadcrumbs";
import SearchBox from "../../../components/SearchBox";
import DeleteModal from "../../../components/modelpopup/DeleteModal";
import AddGradeMasterModal from "../../../components/modelpopup/AddGradeMasterModal";
import { Button, Modal } from "react-bootstrap";

const GradeMaster = () => {
  const [data, setData] = useState([
    {
      id: 1,
      gradename: "Grade A",
      range: "1500000",
      status: "Active",
    },
    {
      id: 2,
      gradename: "Grade B",
      range: "1000000",
      status: "Inactive",
    },
  ]);
  const [filteredData, setFilteredData] = useState(null);
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
  const [filterGradeName, setFilterGradeName] = useState("");
  const [filterRange, setFilterRange] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const columns = [
    {
      title: "Sl.No",
      dataIndex: "id",
      sorter: (a, b) => a.id - b.id,
      className: "text-center",
    },
    {
      title: "Grade Name",
      dataIndex: "gradename",
      sorter: (a, b) => a.gradename.localeCompare(b.gradename),
      className: "text-center",
    },
    {
      title: "Salary Range",
      dataIndex: "range",
      sorter: (a, b) => parseInt(a.range) - parseInt(b.range),
      className: "text-center",
    },
    {
      title: "Action",
      key: "action",
      align: "center",
      render: (_, record) => (
        <Space size="middle">
          <Link
            to="#"
            data-bs-toggle="modal"
            data-bs-target="#edit_salary"
            style={{ color: "#1890ff" }}
          >
            <i className="fa fa-pencil" style={{ marginRight: 5 }} />
          </Link>
          <Link
            to="#"
            data-bs-toggle="modal"
            data-bs-target="#delete"
            style={{ color: "red" }}
          >
            <i className="fa fa-trash" style={{ marginRight: 5 }} />
          </Link>
        </Space>
      ),
      className: "text-center",
    },
  ];

  const handleSearch = (value) => {
    setSearchTerm(value);
    const filtered = data.filter(
      (item) =>
        item.gradename.toLowerCase().includes(value.toLowerCase()) ||
        item.range.toLowerCase().includes(value.toLowerCase()) ||
        item.status.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredData(filtered);
  };

  const showFilterModal = () => {
    setIsFilterModalVisible(true);
  };

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    const filtered = data.filter((item) => {
      const nameMatch = filterGradeName
        ? item.gradename.toLowerCase().includes(filterGradeName.toLowerCase())
        : true;
      const rangeMatch = filterRange
        ? item.range.toLowerCase().includes(filterRange.toLowerCase())
        : true;
      const statusMatch = filterStatus ? item.status === filterStatus : true;
      return nameMatch && rangeMatch && statusMatch;
    });
    setFilteredData(filtered);
    setIsFilterModalVisible(false);
  };

  const handleFilterCancel = () => {
    setIsFilterModalVisible(false);
  };

  const handleResetFilters = () => {
    setFilterGradeName("");
    setFilterRange("");
    setFilterStatus("");
    setFilteredData(null);
    setSearchTerm("");
    setIsFilterModalVisible(false);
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
          .action-icon {
            font-size: 1rem;
            transition: transform 0.2s ease;
            padding: 6px;
            border-radius: 4px;
          }
          .action-icon:hover {
            transform: scale(1.1);
          }
          .btn-outline-success, .btn-outline-danger, .btn-outline-primary {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 32px;
            height: 32px;
            padding: 0;
            margin: 0 4px;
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
          .badge {
            padding: 6px 12px;
            border-radius: 12px;
            font-size: 0.85rem;
            font-weight: 500;
            cursor: pointer;
            display: inline-block;
            min-width: 80px;
            text-align: center;
          }
          .modal-content {
            border-radius: 10px;
          }
          .modal-header {
            background: #007bff;
            color: white;
            border-top-left-radius: 10px;
            border-top-right-radius: 10px;
            padding: 1rem 1.5rem;
          }
          .modal-body {
            padding: 2rem;
          }
          .form-group {
            margin-bottom: 1.5rem;
          }
          .form-control, .form-select {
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
          .dashboard-card {
            background: #ffffff;
            border-radius: 12px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
            transition: transform 0.3s ease, box-shadow 0.3s ease;
          }
          .dashboard-card:hover {
            transform: translateY(-6px);
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
          }
          .dropdown-menu {
            min-width: 120px;
            border-radius: 6px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          }
          .dropdown-item {
            font-size: 0.9rem;
            padding: 8px 16px;
            display: flex;
            align-items: center;
          }
          .dropdown-item i {
            margin-right: 8px;
          }
          .dropdown-item:hover {
            background-color: #e6f3ff;
          }
          .table-avatar img {
            width: 32px;
            height: 32px;
            border-radius: 50%;
            margin-right: 8px;
          }
          .action-label {
            text-align: center;
          }
          .status-dropdown-toggle::after {
            margin-left: 8px;
            vertical-align: middle;
          }
        `}
      </style>
      <div className="content container-fluid">
        <Breadcrumbs
          maintitle="Grade Master"
          title="Dashboard"
          subtitle="Master"
          modal="#add_grade"
          name="Add Grade"
        />

        <div className="row mb-3">
          <div className="d-flex justify-content-between">
            <SearchBox onSearch={handleSearch} />
            <button
              className="filter-btn"
              onClick={showFilterModal}
            >
              <i className="fa fa-filter mr-1" /> Filter
            </button>
          </div>
        </div>

        <div className="row">
          <div className="col-md-12">
            <div className="table-responsive rounded">
              <div className="container-fluid">
                <div className="table-scroll-container">
                  <Table
                    className="table-striped shadow-sm"
                    columns={columns}
                    dataSource={filteredData || data}
                    rowKey={(record) => record.id}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <AddGradeMasterModal />
        <DeleteModal Name="Delete Grade" />

        {/* Filter Modal */}
        <Modal
          show={isFilterModalVisible}
          onHide={handleFilterCancel}
          centered
          backdrop="static"
          keyboard={false}
        >
          <Modal.Header closeButton>
            <Modal.Title>Filter Grades</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <form onSubmit={handleFilterSubmit}>
              <div className="form-group">
                <label className="form-label">Grade Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter grade name"
                  value={filterGradeName}
                  onChange={(e) => setFilterGradeName(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Salary Range</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter salary range"
                  value={filterRange}
                  onChange={(e) => setFilterRange(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Status</label>
                <select
                  className="form-select"
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                >
                  <option value="">Select status</option>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
              <div className="d-flex justify-content-end">
                <Button
                  variant="secondary"
                  className="me-2"
                  onClick={handleResetFilters}
                >
                  Reset
                </Button>
                <Button
                  variant="light"
                  className="me-2"
                  onClick={handleFilterCancel}
                >
                  Cancel
                </Button>
                <Button type="submit" variant="primary">
                  Apply
                </Button>
              </div>
            </form>
          </Modal.Body>
        </Modal>
      </div>
    </div>
  );
};

export default GradeMaster;