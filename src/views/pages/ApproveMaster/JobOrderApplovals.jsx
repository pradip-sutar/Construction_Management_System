import React, { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumbs from "../../../components/Breadcrumbs";
import SearchBox from "../../../components/SearchBox";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Button, Modal } from "react-bootstrap";
import moment from "moment";

const JobOrder = () => {
    const [data, setData] = useState([
        {
            id: 1,
            projectName: "Site A",
            boqNumber: "BOQ-101",
            jobOrderNumber: "JO-001",
            jobOrderDate: "2025-05-01",
            contractorName: "ABC Construction",
            workDescription: "Foundation Work",
            manpowerRequirement: "50 Workers",
            workDuration: "30 Days",
            startDate: "2025-05-05",
            completionDate: "2025-06-04",
            paymentTerms: "30% advance, 70% on completion",
            remarks: "Urgent",
            status: "",
        },
        {
            id: 2,
            projectName: "Site B",
            boqNumber: "BOQ-102",
            jobOrderNumber: "JO-002",
            jobOrderDate: "2025-05-02",
            contractorName: "XYZ Constructions",
            workDescription: "Wall Construction",
            manpowerRequirement: "30 Workers",
            workDuration: "20 Days",
            startDate: "2025-05-08",
            completionDate: "2025-05-28",
            paymentTerms: "50% upfront, 50% on completion",
            remarks: "On hold",
            status: "",
        },
    ]);
    const [filteredData, setFilteredData] = useState(null);
    const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
    const [filterProjectName, setFilterProjectName] = useState("");
    const [filterContractorName, setFilterContractorName] = useState("");
    const [filterStatus, setFilterStatus] = useState("");
    const [filterDateRange, setFilterDateRange] = useState([null, null]);
    const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

    const handleStatusChange = (id, newStatus) => {
        const updated = data.map((item) =>
            item.id === id ? { ...item, status: newStatus } : item
        );
        setData(updated);
        if (filteredData) {
            const updatedFiltered = filteredData.map((item) =>
                item.id === id ? { ...item, status: newStatus } : item
            );
            setFilteredData(updatedFiltered);
        }
    };

    const showFilterModal = () => {
        setIsFilterModalVisible(true);
    };

    const handleFilterSubmit = (e) => {
        e.preventDefault();
        const filtered = data.filter((item) => {
            const projectMatch = filterProjectName
                ? item.projectName.toLowerCase().includes(filterProjectName.toLowerCase())
                : true;
            const contractorMatch = filterContractorName
                ? item.contractorName
                    .toLowerCase()
                    .includes(filterContractorName.toLowerCase())
                : true;
            const statusMatch = filterStatus ? item.status === filterStatus : true;
            const dateMatch = filterDateRange[0] && filterDateRange[1]
                ? moment(item.jobOrderDate).isBetween(
                    moment(filterDateRange[0]),
                    moment(filterDateRange[1]),
                    "day",
                    "[]"
                )
                : true;
            return projectMatch && contractorMatch && statusMatch && dateMatch;
        });
        setFilteredData(filtered);
        setIsFilterModalVisible(false);
    };

    const handleFilterCancel = () => {
        setIsFilterModalVisible(false);
    };

    const handleResetFilters = () => {
        setFilterProjectName("");
        setFilterContractorName("");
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
            case "Rejected":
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
                    maintitle="Job Orders"
                    title="Dashboard"
                    subtitle="Job Orders"
                />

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
                                                <th onClick={() => requestSort("projectName")}>Project Name</th>
                                                <th onClick={() => requestSort("boqNumber")}>BOQ Number</th>
                                                <th onClick={() => requestSort("jobOrderNumber")}>Job Order Number</th>
                                                <th onClick={() => requestSort("jobOrderDate")}>Job Order Date</th>
                                                <th onClick={() => requestSort("contractorName")}>Contractor Name</th>
                                                <th onClick={() => requestSort("workDescription")}>Work Description</th>
                                                <th onClick={() => requestSort("manpowerRequirement")}>Manpower Requirement</th>
                                                <th onClick={() => requestSort("workDuration")}>Work Duration</th>
                                                <th onClick={() => requestSort("startDate")}>Start Date</th>
                                                <th onClick={() => requestSort("completionDate")}>Completion Date</th>
                                                <th onClick={() => requestSort("paymentTerms")}>Payment Terms</th>
                                                <th onClick={() => requestSort("remarks")}>Remarks</th>
                                                <th onClick={() => requestSort("status")}>Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {sortedData().map((row, index) => (
                                                <tr key={row.id}>
                                                    <td>{index + 1}</td>
                                                    <td>{row.projectName}</td>
                                                    <td>{row.boqNumber}</td>
                                                    <td>{row.jobOrderNumber}</td>
                                                    <td>{row.jobOrderDate}</td>
                                                    <td>{row.contractorName}</td>
                                                    <td>{row.workDescription}</td>
                                                    <td>{row.manpowerRequirement}</td>
                                                    <td>{row.workDuration}</td>
                                                    <td>{row.startDate}</td>
                                                    <td>{row.completionDate}</td>
                                                    <td>{row.paymentTerms}</td>
                                                    <td>{row.remarks}</td>
                                                    <td>
                                                        <div className="dropdown action-label">
                                                            <span
                                                                className={getStatusColor(row.status)}
                                                                style={{ cursor: "pointer" }}
                                                                data-bs-toggle="dropdown"
                                                                aria-expanded="false"
                                                            >
                                                                {row.status || "Select Status"}
                                                            </span>
                                                            <div className="dropdown-menu">
                                                                <Link
                                                                    className="dropdown-item"
                                                                    to="#"
                                                                    onClick={() => handleStatusChange(row.id, "Approved")}
                                                                >
                                                                    <i className="far fa-dot-circle text-success" /> Approved
                                                                </Link>
                                                                <Link
                                                                    className="dropdown-item"
                                                                    to="#"
                                                                    onClick={() => handleStatusChange(row.id, "Pending")}
                                                                >
                                                                    <i className="far fa-dot-circle text-warning" /> Pending
                                                                </Link>
                                                                <Link
                                                                    className="dropdown-item"
                                                                    to="#"
                                                                    onClick={() => handleStatusChange(row.id, "Cancelled")}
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
                        <Modal.Title>Filter Job Orders</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <form onSubmit={handleFilterSubmit}>
                            <div className="form-group">
                                <label className="form-label">Project Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter project name"
                                    value={filterProjectName}
                                    onChange={(e) => setFilterProjectName(e.target.value)}
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Contractor Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter contractor name"
                                    value={filterContractorName}
                                    onChange={(e) => setFilterContractorName(e.target.value)}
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
                                    <option value="Rejected">Rejected</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Job Order Date Range</label>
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

export default JobOrder;