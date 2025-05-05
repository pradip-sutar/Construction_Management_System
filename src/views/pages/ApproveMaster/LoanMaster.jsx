import React, { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumbs from "../../../components/Breadcrumbs";
import SearchBox from "../../../components/SearchBox";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Button, Modal } from "react-bootstrap";
import moment from "moment";

const LoanMaster = () => {
  const [data, setData] = useState([
    { id: 1, emp_id: "emp-231", emp_name: "XYZ", date: "2027-09-23", Amount: 100000, status: "" },
    { id: 2 , emp_id: "emp-154", emp_name: "YYX", date: "2027-09-23", Amount: 100000, status: "" },
    { id: 3 , emp_id: "emp-098", emp_name: "XXY", date: "2027-09-23", Amount: 100000, status: "" },
  ]);
  const [filteredData, setFilteredData] = useState(null);
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
  const [filterEmpName, setFilterEmpName] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterDateRange, setFilterDateRange] = useState([null, null]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

  const statusCounts = {
    total: data.length,
    approved: data.filter((d) => d.status === "Approved").length,
    pending: data.filter((d) => d.status === "Pending").length,
    cancelled: data.filter((d) => d.status === "Cancelled").length,
  };

  const dashboardValues = [
    { id: 1, title: "Total Loan", value: statusCounts.total },
    { id: 2, title: "Total Approved", value: statusCounts.approved },
    { id: 3, title: "Pending Approval", value: statusCounts.pending },
    { id: 4, title: "Cancel Approval", value: statusCounts.cancelled },
  ];

  const handleStatusChange = (id, newStatus) => {
    const updatedData = data.map((record) =>
      record.id === id ? { ...record, status: newStatus } : record
    );
    setData(updatedData);
    if (filteredData) {
      const updatedFilteredData = filteredData.map((record) =>
        record.id === id ? { ...record, status: newStatus } : record
      );
      setFilteredData(updatedFilteredData);
    }
  };

  const showFilterModal = () => {
    setIsFilterModalVisible(true);
  };

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    const filtered = data.filter((item) => {
      const nameMatch = filterEmpName
        ? item.emp_name.toLowerCase().includes(filterEmpName.toLowerCase())
        : true;
      const statusMatch = filterStatus ? item.status === filterStatus : true;
      const dateMatch = filterDateRange[0] && filterDateRange[1]
        ? moment(item.date).isBetween(
            moment(filterDateRange[0]),
            moment(filterDateRange[1]),
            "day",
            "[]"
          )
        : true;
      return nameMatch && statusMatch && dateMatch;
    });
    setFilteredData(filtered);
    setIsFilterModalVisible(false);
  };

  const handleFilterCancel = () => {
    setIsFilterModalVisible(false);
  };

  const handleResetFilters = () => {
    setFilterEmpName("");
    setFilterStatus("");
    setFilterDateRange([null, null]);
    setFilteredData(null);
    setIsFilterModalVisible(false);
  };

  const requestSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const sortedData = () => {
    const sorted = filteredData || data;
    if (!sortConfig.key) return sorted;
    return [...sorted].sort((a, b) => {
      if (sortConfig.key === "index") {
        return sortConfig.direction === "asc" ? 1 : -1;
      }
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

  const getStatusColor = (status) => {
    switch (status) {
      case "Approved":
        return "badge bg-success";
      case "Pending":
        return "badge bg-warning";
      case "Cancelled":
        return "badge bg-danger";
      default:
        return "badge bg-secondary";
    }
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
            cursor: pointer;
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
            padding: 4px 10px;
            border-radius: 12px;
            font-size: 0.85rem;
            font-weight: 500;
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
          }
          .dropdown-item {
            font-size: 0.9rem;
            padding: 8px 16px;
          }
          .dropdown-item i {
            margin-right: 8px;
          }
        `}
      </style>
      <div className="content container-fluid">
        <Breadcrumbs
          maintitle="Loan Master"
          title="Dashboard"
          subtitle="Approve Master"
        />

        <div className="row justify-content-center mb-4">
          {dashboardValues.map((item) => (
            <div className="col-md-3 col-sm-6 mb-4" key={item.id}>
              <div className="dashboard-card p-4 text-center">
                <h3 className="text-primary mb-2">
                  <b>{item.value}</b>
                </h3>
                <p className="mb-0 fw-semibold text-dark">{item.title}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="row mb-3">
          <div className="d-flex justify-content-between">
            <SearchBox />
            <button
              className="filter-btn"
              data-bs-toggle="modal"
              data-bs-target="#filterModal"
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
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th onClick={() => requestSort("index")}>Sl. No.</th>
                        <th onClick={() => requestSort("emp_id")}>Loan ID</th>
                        <th onClick={() => requestSort("emp_name")}>Employee Name</th>
                        <th onClick={() => requestSort("date")}>Date</th>
                        <th onClick={() => requestSort("Amount")}>Amount</th>
                        <th onClick={() => requestSort("status")}>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sortedData().map((record, index) => (
                        <tr key={record.id}>
                          <td>{index + 1}</td>
                          <td>{record.emp_id}</td>
                          <td>{record.emp_name}</td>
                          <td>{record.date}</td>
                          <td>${record.Amount.toFixed(2)}</td>
                          <td>
                            <div className="dropdown action-label">
                              <span
                                className={getStatusColor(record.status)}
                                style={{ cursor: "pointer" }}
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                              >
                                {record.status || "Select Status"}
                              </span>
                              <div className="dropdown-menu">
                                <Link
                                  className="dropdown-item"
                                  to="#"
                                  onClick={() => handleStatusChange(record.id, "Approved")}
                                >
                                  <i className="far fa-dot-circle text-success" /> Approved
                                </Link>
                                <Link
                                  className="dropdown-item"
                                  to="#"
                                  onClick={() => handleStatusChange(record.id, "Pending")}
                                >
                                  <i className="far fa-dot-circle text-warning" /> Pending
                                </Link>
                                <Link
                                  className="dropdown-item"
                                  to="#"
                                  onClick={() => handleStatusChange(record.id, "Cancelled")}
                                >
                                  <i className="far fa-dot-circle text-danger" /> Cancelled
                                </Link>
                              </div>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Modal */}
        <Modal
          show={isFilterModalVisible}
          onHide={handleFilterCancel}
          centered
          backdrop="static"
          keyboard={false}
        >
          <Modal.Header closeButton>
            <Modal.Title>Filter Loans</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <form onSubmit={handleFilterSubmit}>
              <div className="form-group">
                <label className="form-label">Employee Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter employee name"
                  value={filterEmpName}
                  onChange={(e) => setFilterEmpName(e.target.value)}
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
                  <option value="Approved">Approved</option>
                  <option value="Pending">Pending</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Date Range</label>
                <div className="d-flex">
                  <DatePicker
                    selected={filterDateRange[0]}
                    onChange={(date) => setFilterDateRange([date, filterDateRange[1]])}
                    selectsStart
                    startDate={filterDateRange[0]}
                    endDate={filterDateRange[1]}
                    className="form-control"
                    placeholderText="Start Date"
                    dateFormat="yyyy-MM-dd"
                  />
                  <DatePicker
                    selected={filterDateRange[1]}
                    onChange={(date) => setFilterDateRange([filterDateRange[0], date])}
                    selectsEnd
                    startDate={filterDateRange[0]}
                    endDate={filterDateRange[1]}
                    minDate={filterDateRange[0]}
                    className="form-control ms-2"
                    placeholderText="End Date"
                    dateFormat="yyyy-MM-dd"
                  />
                </div>
              </div>
              <div className="d-flex justify-content-end">
                <Button variant="secondary" className="me-2" onClick={handleResetFilters}>
                  Reset
                </Button>
                <Button variant="light" className="me-2" onClick={handleFilterCancel}>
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

export default LoanMaster;