/* eslint-disable no-unused-expressions */

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Space, Table } from "antd";
import DeleteModal from "../../../components/modelpopup/DeleteModal";
import Breadcrumbs from "../../../components/Breadcrumbs";
import SearchBox from "../../../components/SearchBox";
import DutyFilter from "../../../components/DutyFilter";
import { OutDoorModal } from "../../../components/modelpopup/OutDoorModal";
import CancelModal from "../../../components/modelpopup/CancelModal";
import CompleteModal from "../../../components/modelpopup/CompleteModal";
import { Button, Modal } from "react-bootstrap";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import moment from "moment";

const OutDoor = () => {
  const [data, setData] = useState([
    {
      id: 1,
      od_no: "John Doe",
      place: "Delhi",
      date: "27 Feb 2023",
      from_time: "10.00",
      to_time: "12.00",
      approve: "Approved",
      status: "Approved",
    },
    {
      id: 2,
      od_no: "John",
      place: "Domenic Houston",
      date: "27 Feb 2023",
      from_time: "1.00",
      to_time: "2.00",
      approve: "Approved",
      status: "Approved",
    },
    {
      id: 3,
      od_no: "Domenic Houston",
      place: "Kolkata",
      date: "28 Feb 2025",
      from_time: "11.00",
      to_time: "2.00",
      approve: "Pending",
      status: "Pending",
    },
  ]);
  const [filteredData, setFilteredData] = useState(null);
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
  const [filterName, setFilterName] = useState("");
  const [filterPlace, setFilterPlace] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterDateRange, setFilterDateRange] = useState([null, null]);

  const columns = [
    {
      title: "Sl No",
      dataIndex: "slNo",
      key: "slNo",
      render: (text, record, index) => <span>{index + 1}</span>,
      className: "text-center",
    },
    {
      title: "OD No.",
      dataIndex: "od_no",
      render: (text) => <span>{text}</span>,
      className: "text-center",
      sorter: (a, b) => a.od_no.localeCompare(b.od_no),
    },
    {
      title: "Date",
      dataIndex: "date",
      render: (text) => <span>{text}</span>,
      className: "text-center",
      sorter: (a, b) => a.date.localeCompare(b.date),
    },
    {
      title: "From Time",
      dataIndex: "from_time",
      render: (text) => <span>{text}</span>,
      className: "text-center",
      sorter: (a, b) => new Date(a.from_time) - new Date(b.from_time),
    },
    {
      title: "To Time",
      dataIndex: "to_time",
      render: (text) => <span>{text}</span>,
      className: "text-center",
      sorter: (a, b) => new Date(a.to_time) - new Date(b.to_time),
    },
    {
      title: "Place",
      dataIndex: "place",
      render: (text) => <span>{text}</span>,
      className: "text-center",
      sorter: (a, b) => a.place.localeCompare(b.place),
    },
    {
      title: "Approve Status",
      dataIndex: "approve",
      render: (text) => (
        <span
          className={`badge ${
            text === "Pending"
              ? "bg-info"
              : text === "Approved"
              ? "bg-success"
              : "bg-danger"
          }`}
        >
          {text}
        </span>
      ),
      className: "text-center",
      sorter: (a, b) => a.approve.localeCompare(b.approve),
    },
    {
      title: "Status",
      dataIndex: "status",
    },
    {
      title: "Action",
      render: () => (
        <Space size="middle">
          <Link
            to="#"
            data-bs-toggle="modal"
            data-bs-target="#add_outdoor"
            style={{ color: "#1890ff" }}
          >
            <i className="fa fa-pencil" style={{ marginRight: 5 }} />
          </Link>
          <Link
            to="#"
            data-bs-toggle="modal"
            data-bs-target="#cancel"
            style={{ color: "red" }}
          >
            <i className="fa fa-times-circle" style={{ marginRight: 5 }} />
          </Link>
          <Link
            to="#"
            data-bs-toggle="modal"
            data-bs-target="#complete"
            style={{ color: "green" }}
          >
            <i
              className="fa fa-check-circle"
              style={{ marginRight: 5, color: "green" }}
            />
          </Link>
        </Space>
      ),
      className: "text-center",
    },
  ];

  const statsData = [
    { id: 1, title: "Total OutDoor", value: "12" },
    { id: 2, title: "Approved OutDoor", value: "11" },
    { id: 3, title: "Complete OutDoor", value: "11" },
    { id: 4, title: "Today OutDoor", value: "1" },
    { id: 5, title: "Cancel OutDoor", value: "0" },
  ];

  const showFilterModal = () => {
    setIsFilterModalVisible(true);
  };

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    const filtered = data.filter((item) => {
      const nameMatch = filterName
        ? item.od_no.toLowerCase().includes(filterName.toLowerCase())
        : true;
      const placeMatch = filterPlace
        ? item.place.toLowerCase().includes(filterPlace.toLowerCase())
        : true;
      const statusMatch = filterStatus ? item.approve === filterStatus : true;
      const dateMatch = filterDateRange[0] && filterDateRange[1]
        ? moment(item.date, "DD MMM YYYY").isBetween(
            moment(filterDateRange[0]),
            moment(filterDateRange[1]),
            "day",
            "[]"
          )
        : true;
      return nameMatch && placeMatch && statusMatch && dateMatch;
    });
    setFilteredData(filtered);
    setIsFilterModalVisible(false);
  };

  const handleFilterCancel = () => {
    setIsFilterModalVisible(false);
  };

  const handleResetFilters = () => {
    setFilterName("");
    setFilterPlace("");
    setFilterStatus("");
    setFilterDateRange([null, null]);
    setFilteredData(null);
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
            width: 150px;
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
          maintitle="OutDoor Duty"
          title="Dashboard"
          subtitle="OutDoor"
          modal="#add_outdoor"
          name="Add Duty"
        />

        <div className="row justify-content-center mb-4">
          {statsData.map((stat) => (
            <div className="col-md-2 col-sm-3 mb-4" key={stat.id}>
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
                    columns={columns}
                    dataSource={filteredData || data}
                    className="table-striped shadow-sm"
                    rowKey={(record) => record.id}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <OutDoorModal />
        <CancelModal Name="Cancel Duty" />
        <CompleteModal Name="Complete Duty" />

        {/* Filter Modal */}
        <Modal
          show={isFilterModalVisible}
          onHide={handleFilterCancel}
          centered
          backdrop="static"
          keyboard={false}
        >
          <Modal.Header closeButton>
            <Modal.Title>Filter OutDoor Duties</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <form onSubmit={handleFilterSubmit}>
              <div className="form-group">
                <label className="form-label">OD No.</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter OD number"
                  value={filterName}
                  onChange={(e) => setFilterName(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Place</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter place"
                  value={filterPlace}
                  onChange={(e) => setFilterPlace(e.target.value)}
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
                    dateFormat="dd MMM yyyy"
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
                    dateFormat="dd MMM yyyy"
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

export default OutDoor;