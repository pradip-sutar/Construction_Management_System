import React, { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumbs from "../../../components/Breadcrumbs";
import SearchBox from "../../../components/SearchBox";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Button, Modal } from "react-bootstrap";
import moment from "moment";
import {
  Avatar_01,
  Avatar_02,
  Avatar_03,
  Avatar_05,
  Avatar_06,
  Avatar_07,
  Avatar_08,
  Avatar_09,
  Avatar_10,
  Avatar_11,
  Avatar_12,
} from "../../../Routes/ImagePath";

const AdminLeave = () => {
  const [data, setData] = useState([
    {
      id: 1,
      image: Avatar_02,
      name: "John Doe",
      role: "Web Designer",
      leavetype: "Medical Leave",
      from: "2023-02-27",
      to: "2023-02-27",
      noofdays: "1 day",
      reason: "Going to Hospital",
      status: "",
    },
    {
      id: 2,
      image: Avatar_01,
      name: "Buster Wigton",
      role: "Web Developer",
      leavetype: "Hospitalisation",
      from: "2023-01-15",
      to: "2023-01-25",
      noofdays: "10 days",
      reason: "Going to Hospital",
      status: "",
    },
    {
      id: 3,
      image: Avatar_03,
      name: "Catherine Manseau",
      role: "Web Developer",
      leavetype: "Maternity Leave",
      from: "2023-01-05",
      to: "2023-01-15",
      noofdays: "10 days",
      reason: "Going to Hospital",
      status: "",
    },
    {
      id: 4,
      image: Avatar_05,
      name: "Domenic Houston",
      role: "Web Developer",
      leavetype: "Casual Leave",
      from: "2023-01-10",
      to: "2023-01-11",
      noofdays: "2 days",
      reason: "Going to Hospital",
      status: "",
    },
    {
      id: 5,
      image: Avatar_06,
      name: "John Doe",
      role: "Web Designer",
      leavetype: "Casual Leave",
      from: "2023-01-09",
      to: "2023-01-10",
      noofdays: "2 days",
      reason: "Going to Hospital",
      status: "",
    },
    {
      id: 6,
      image: Avatar_07,
      name: "John Smith",
      role: "Android Developer",
      leavetype: "LOP",
      from: "2023-02-24",
      to: "2023-02-25",
      noofdays: "2 days",
      reason: "Personal",
      status: "",
    },
    {
      id: 7,
      image: Avatar_08,
      name: "Melita Faucher",
      role: "Web Developer",
      leavetype: "Casual Leave",
      from: "2023-01-13",
      to: "2023-01-14",
      noofdays: "2 days",
      reason: "Going to Hospital",
      status: "",
    },
    {
      id: 8,
      image: Avatar_02,
      name: "Mike Litorus",
      role: "IOS Developer",
      leavetype: "Paternity Leave",
      from: "2023-02-13",
      to: "2023-02-17",
      noofdays: "5 days",
      reason: "Going to Hospital",
      status: "",
    },
    {
      id: 9,
      image: Avatar_09,
      name: "Richard Miles",
      role: "Web Designer",
      leavetype: "Casual Leave",
      from: "2023-03-08",
      to: "2023-03-09",
      noofdays: "2 days",
      reason: "Going to Hospital",
      status: "",
    },
    {
      id: 10,
      image: Avatar_10,
      name: "Richard Parker",
      role: "Web Developer",
      leavetype: "Casual Leave",
      from: "2023-01-30",
      to: "2023-01-31",
      noofdays: "2 days",
      reason: "Personal",
      status: "",
    },
    {
      id: 11,
      image: Avatar_11,
      name: "Rolland Webber",
      role: "Web Developer",
      leavetype: "Casual Leave",
      from: "2023-01-07",
      to: "2023-01-08",
      noofdays: "2 days",
      reason: "Going to Hospital",
      status: "",
    },
    {
      id: 12,
      image: Avatar_12,
      name: "Tarah Shropshire",
      role: "Web Developer",
      leavetype: "Paternity Leave",
      from: "2023-01-10",
      to: "2023-01-10",
      noofdays: "1 day",
      reason: "Going to Hospital",
      status: "",
    },
  ]);
  const [filteredData, setFilteredData] = useState(null);
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);
  const [editRecord, setEditRecord] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [filterName, setFilterName] = useState("");
  const [filterLeaveType, setFilterLeaveType] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterDateRange, setFilterDateRange] = useState([null, null]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

  const statsData = [
    { id: 1, title: "Today Leave", value: "12" },
    { id: 2, title: "Completed Leaves", value: "8" },
    { id: 3, title: "Upcoming Leaves", value: "4" },
    { id: 4, title: "Pending Requests", value: "0" },
  ];

  const handleEdit = (record) => {
    setEditRecord(record);
    setIsEditModalVisible(true);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    const updatedData = data.map((item) =>
      item.id === editRecord.id ? { ...editRecord } : item
    );
    setData(updatedData);
    if (filteredData) {
      const updatedFiltered = filteredData.map((item) =>
        item.id === editRecord.id ? { ...editRecord } : item
      );
      setFilteredData(updatedFiltered);
    }
    setIsEditModalVisible(false);
    setEditRecord(null);
  };

  const handleDelete = (id) => {
    setDeleteId(id);
    setIsDeleteModalVisible(true);
  };

  const confirmDelete = () => {
    const updatedData = data.filter((item) => item.id !== deleteId);
    setData(updatedData);
    if (filteredData) {
      const updatedFiltered = filteredData.filter((item) => item.id !== deleteId);
      setFilteredData(updatedFiltered);
    }
    setIsDeleteModalVisible(false);
    setDeleteId(null);
  };

  const showFilterModal = () => {
    setIsFilterModalVisible(true);
  };

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    const filtered = data.filter((item) => {
      const nameMatch = filterName
        ? item.name.toLowerCase().includes(filterName.toLowerCase())
        : true;
      const leaveTypeMatch = filterLeaveType
        ? item.leavetype.toLowerCase().includes(filterLeaveType.toLowerCase())
        : true;
      const statusMatch = filterStatus ? item.status === filterStatus : true;
      const dateMatch = filterDateRange[0] && filterDateRange[1]
        ? moment(item.from).isBetween(
            moment(filterDateRange[0]),
            moment(filterDateRange[1]),
            "day",
            "[]"
          )
        : true;
      return nameMatch && leaveTypeMatch && statusMatch && dateMatch;
    });
    setFilteredData(filtered);
    setIsFilterModalVisible(false);
  };

  const handleFilterCancel = () => {
    setIsFilterModalVisible(false);
  };

  const handleResetFilters = () => {
    setFilterName("");
    setFilterLeaveType("");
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
      case "Declined":
        return "badge bg-danger";
      case "New":
        return "badge bg-info";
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
          maintitle="Leaves"
          title="Dashboard"
          subtitle="Leaves"
        />

        <div className="row justify-content-center mb-4">
          {statsData.map((stat) => (
            <div className="col-md-3 col-sm-6 mb-4" key={stat.id}>
              <div className="dashboard-card p-4 text-center">
                <h3 className="text-primary mb-2">
                  <b>{stat.value}</b>
                </h3>
                <p className="mb-0 fw-semibold text-dark">{stat.title}</p>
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
                        <th onClick={() => requestSort("index")}>Sr No</th>
                        <th onClick={() => requestSort("name")}>Employee</th>
                        <th onClick={() => requestSort("leavetype")}>Leave Type</th>
                        <th onClick={() => requestSort("from")}>From</th>
                        <th onClick={() => requestSort("to")}>To</th>
                        <th onClick={() => requestSort("noofdays")}>No Of Days</th>
                        <th onClick={() => requestSort("reason")}>Reason</th>
                        <th onClick={() => requestSort("status")}>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sortedData().map((row, index) => (
                        <tr key={row.id}>
                          <td>{index + 1}</td>
                          <td>
                            <span className="table-avatar">
                              <img src={row.image} alt="" />
                              {row.name}
                            </span>
                          </td>
                          <td>{row.leavetype}</td>
                          <td>{row.from}</td>
                          <td>{row.to}</td>
                          <td>{row.noofdays}</td>
                          <td>{row.reason}</td>
                          <td>
                            <div className="dropdown action-label">
                              <span
                                className={`status-dropdown-toggle ${getStatusColor(row.status)}`}
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                                role="button"
                              >
                                {row.status || "Select Status"}
                              </span>
                              <div className="dropdown-menu">
                                <Link
                                  className="dropdown-item"
                                  to="#"
                                  onClick={() =>
                                    setData(
                                      data.map((item) =>
                                        item.id === row.id
                                          ? { ...item, status: "New" }
                                          : item
                                      )
                                    )
                                  }
                                >
                                  <i className="far fa-dot-circle text-info" /> New
                                </Link>
                                <Link
                                  className="dropdown-item"
                                  to="#"
                                  onClick={() =>
                                    setData(
                                      data.map((item) =>
                                        item.id === row.id
                                          ? { ...item, status: "Pending" }
                                          : item
                                      )
                                    )
                                  }
                                >
                                  <i className="far fa-dot-circle text-warning" /> Pending
                                </Link>
                                <Link
                                  className="dropdown-item"
                                  to="#"
                                  onClick={() =>
                                    setData(
                                      data.map((item) =>
                                        item.id === row.id
                                          ? { ...item, status: "Approved" }
                                          : item
                                      )
                                    )
                                  }
                                >
                                  <i className="far fa-dot-circle text-success" /> Approved
                                </Link>
                                <Link
                                  className="dropdown-item"
                                  to="#"
                                  onClick={() =>
                                    setData(
                                      data.map((item) =>
                                        item.id === row.id
                                          ? { ...item, status: "Declined" }
                                          : item
                                      )
                                    )
                                  }
                                >
                                  <i className="far fa-dot-circle text-danger" /> Declined
                                </Link>
                              </div>
                            </div>
                          </td>
                          <td>
                            <div className="dropdown dropdown-action text-end">
                              <Link
                                to="#"
                                className="action-icon dropdown-toggle"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                              >
                                <i className="material-icons">more_vert</i>
                              </Link>
                              <div className="dropdown-menu dropdown-menu-right">
                                <Link
                                  className="dropdown-item"
                                  to="#"
                                  onClick={() => handleEdit(row)}
                                >
                                  <i className="fa fa-pencil m-r-5" /> Edit
                                </Link>
                                <Link
                                  className="dropdown-item"
                                  to="#"
                                  onClick={() => handleDelete(row.id)}
                                >
                                  <i className="fa-regular fa-trash-can m-r-5" /> Delete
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
            <Modal.Title>Filter Leaves</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <form onSubmit={handleFilterSubmit}>
              <div className="form-group">
                <label className="form-label">Employee Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter employee name"
                  value={filterName}
                  onChange={(e) => setFilterName(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Leave Type</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter leave type"
                  value={filterLeaveType}
                  onChange={(e) => setFilterLeaveType(e.target.value)}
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
                  <option value="New">New</option>
                  <option value="Pending">Pending</option>
                  <option value="Approved">Approved</option>
                  <option value="Declined">Declined</option>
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

        {/* Edit Modal */}
        <Modal
          show={isEditModalVisible}
          onHide={() => setIsEditModalVisible(false)}
          centered
          backdrop="static"
          keyboard={false}
        >
          <Modal.Header closeButton>
            <Modal.Title>Edit Leave</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <form onSubmit={handleEditSubmit}>
              <div className="form-group">
                <label className="form-label">Employee Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={editRecord?.name || ""}
                  onChange={(e) =>
                    setEditRecord({ ...editRecord, name: e.target.value })
                  }
                />
              </div>
              <div className="form-group">
                <label className="form-label">Leave Type</label>
                <input
                  type="text"
                  className="form-control"
                  value={editRecord?.leavetype || ""}
                  onChange={(e) =>
                    setEditRecord({ ...editRecord, leavetype: e.target.value })
                  }
                />
              </div>
              <div className="form-group">
                <label className="form-label">From</label>
                <input
                  type="date"
                  className="form-control"
                  value={editRecord?.from || ""}
                  onChange={(e) =>
                    setEditRecord({ ...editRecord, from: e.target.value })
                  }
                />
              </div>
              <div className="form-group">
                <label className="form-label">To</label>
                <input
                  type="date"
                  className="form-control"
                  value={editRecord?.to || ""}
                  onChange={(e) =>
                    setEditRecord({ ...editRecord, to: e.target.value })
                  }
                />
              </div>
              <div className="form-group">
                <label className="form-label">No of Days</label>
                <input
                  type="text"
                  className="form-control"
                  value={editRecord?.noofdays || ""}
                  onChange={(e) =>
                    setEditRecord({ ...editRecord, noofdays: e.target.value })
                  }
                />
              </div>
              <div className="form-group">
                <label className="form-label">Reason</label>
                <input
                  type="text"
                  className="form-control"
                  value={editRecord?.reason || ""}
                  onChange={(e) =>
                    setEditRecord({ ...editRecord, reason: e.target.value })
                  }
                />
              </div>
              <div className="form-group">
                <label className="form-label">Status</label>
                <select
                  className="form-select"
                  value={editRecord?.status || ""}
                  onChange={(e) =>
                    setEditRecord({ ...editRecord, status: e.target.value })
                  }
                >
                  <option value="">Select Status</option>
                  <option value="New">New</option>
                  <option value="Pending">Pending</option>
                  <option value="Approved">Approved</option>
                  <option value="Declined">Declined</option>
                </select>
              </div>
              <div className="d-flex justify-content-end">
                <Button
                  variant="light"
                  className="me-2"
                  onClick={() => setIsEditModalVisible(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" variant="primary">
                  Save
                </Button>
              </div>
            </form>
          </Modal.Body>
        </Modal>

        {/* Delete Modal */}
        <Modal
          show={isDeleteModalVisible}
          onHide={() => setIsDeleteModalVisible(false)}
          centered
          backdrop="static"
          keyboard={false}
        >
          <Modal.Header closeButton>
            <Modal.Title>Delete Leave</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <p>Are you sure you want to delete this leave record?</p>
            <div className="d-flex justify-content-end">
              <Button
                variant="light"
                className="me-2"
                onClick={() => setIsDeleteModalVisible(false)}
              >
                Cancel
              </Button>
              <Button variant="danger" onClick={confirmDelete}>
                Delete
              </Button>
            </div>
          </Modal.Body>
        </Modal>
      </div>
    </div>
  );
};

export default AdminLeave;