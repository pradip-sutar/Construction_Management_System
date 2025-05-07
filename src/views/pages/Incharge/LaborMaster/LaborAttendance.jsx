import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import {
    Avatar_01,
    Avatar_04,
    Avatar_05,
    Avatar_09,
    Avatar_10,
    Avatar_11,
    Avatar_12,
    Avatar_13,
    Avatar_16,
} from "../../../../Routes/ImagePath";
import AttendenceModelPopup from "../../../../components/modelpopup/AttendenceModelPopup";
import SearchBox from "../../../../components/SearchBox";
import Breadcrumbs from "../../../../components/Breadcrumbs";

const LaborAttendance = () => {
    const [data] = useState([
        {
            id: 1,
            name: "John Doe",
            avatar: Avatar_09,
            attendance: [
                "P", "P", "A", "P", "HD", "P", "P", "P", "A", "P",
                "P", "P", "P", "A", "P", "P", "HD", "P", "P", "P",
                "A", "P", "P", "P", "P", "A", "P", "P", "HD", "P", "P"
            ],
        },
        {
            id: 2,
            name: "Mike Smith",
            avatar: Avatar_05,
            attendance: [
                "P", "A", "P", "P", "P", "P", "HD", "P", "P", "A",
                "P", "P", "P", "P", "A", "P", "P", "P", "HD", "P",
                "P", "P", "A", "P", "P", "P", "P", "A", "P", "P", "P"
            ],
        },
        {
            id: 3,
            name: "Jane Roe",
            avatar: Avatar_11,
            attendance: [
                "P", "P", "P", "A", "P", "P", "P", "HD", "P", "P",
                "A", "P", "P", "P", "P", "A", "P", "P", "P", "HD",
                "P", "P", "P", "A", "P", "P", "P", "P", "A", "P", "P"
            ],
        },
        {
            id: 4,
            name: "Tom Brown",
            avatar: Avatar_01,
            attendance: [
                "HD", "P", "P", "P", "A", "P", "P", "P", "P", "A",
                "P", "P", "HD", "P", "P", "P", "A", "P", "P", "P",
                "P", "A", "P", "P", "P", "HD", "P", "P", "P", "A", "P"
            ],
        },
    ]);
    const [filteredData, setFilteredData] = useState(null);
    const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
    const [filterName, setFilterName] = useState("");
    const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

    const filterModalRef = useRef(null);

    // Initialize Bootstrap modal
    useEffect(() => {
        import("bootstrap/dist/js/bootstrap.bundle.min.js").then(() => {
            const filterModalElement = document.getElementById("filterModal");
            if (filterModalElement) {
                filterModalRef.current = new window.bootstrap.Modal(filterModalElement, {
                    backdrop: "static",
                    keyboard: false,
                });
            }
        });

        return () => {
            if (filterModalRef.current) filterModalRef.current.dispose();
        };
    }, []);

    // Control modal visibility
    useEffect(() => {
        if (filterModalRef.current) {
            if (isFilterModalVisible) {
                filterModalRef.current.show();
            } else {
                filterModalRef.current.hide();
            }
        }
    }, [isFilterModalVisible]);

    const showFilterModal = () => {
        setIsFilterModalVisible(true);
    };

    const handleFilterSubmit = (e) => {
        e.preventDefault();
        const filtered = data.filter((item) =>
            filterName ? item.name.toLowerCase().includes(filterName.toLowerCase()) : true
        );
        setFilteredData(filtered);
        setIsFilterModalVisible(false);
    };

    const handleFilterCancel = () => {
        setIsFilterModalVisible(false);
    };

    const handleResetFilters = () => {
        setFilterName("");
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
            if (sortConfig.key === "id") {
                return sortConfig.direction === "asc" ? a.id - b.id : b.id - a.id;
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

    return (
        <>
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
            text-align: center;
          }
          .table tbody tr:hover td {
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
          .table-avatar {
            display: flex;
            align-items: center;
            gap: 10px;
          }
          .avatar.avatar-xs {
            width: 32px;
            height: 32px;
            border-radius: 50%;
          }
          .half-day {
            display: flex;
            justify-content: center;
            gap: 5px;
          }
          .fa-check {
            color: #28a745;
          }
          .fa-close {
            color: #dc3545;
          }
        `}
            </style>
            <div className="page-wrapper">

                <div className="content container-fluid">

                    <Breadcrumbs
                        maintitle="Labor Attendance"
                        title="DashbSite Manageroard"
                        subtitle="Site Incharge"
                    />
                    <div className="row mb-3">
                        <div className="col-md-12 d-flex justify-content-between align-items-center">
                            <SearchBox />
                            <button className="filter-btn" data-bs-toggle="modal" data-bs-target="#filterModal">
                                <i className="fa fa-filter mr-1" /> Filter
                            </button>
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-lg-12">
                            <div className="table-responsive rounded">
                                <div className="table-scroll-container">
                                    <table className="table table-striped custom-table table-nowrap">
                                        <thead>
                                            <tr>
                                                <th onClick={() => requestSort("name")}>Laborer</th>
                                                {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                                                    <th key={day}>{day}</th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {sortedData().map((laborer) => (
                                                <tr key={laborer.id}>
                                                    <td>
                                                        <h2 className="table-avatar">
                                                            <Link className="avatar avatar-xs" to="/profile">
                                                                <img alt="" src={laborer.avatar} />
                                                            </Link>
                                                            <Link to="/profile">{laborer.name}</Link>
                                                        </h2>
                                                    </td>
                                                    {laborer.attendance.map((status, index) => (
                                                        <td key={index}>
                                                            {status === "P" ? (
                                                                <Link
                                                                    to="#"
                                                                    data-bs-toggle="modal"
                                                                    data-bs-target="#attendance_info"
                                                                >
                                                                    <i className="fa fa-check text-success" />
                                                                </Link>
                                                            ) : status === "A" ? (
                                                                <i className="fa fa-close text-danger" />
                                                            ) : (
                                                                <div className="half-day">
                                                                    <span className="first-off">
                                                                        {status === "HD" ? (
                                                                            <Link
                                                                                to="#"
                                                                                data-bs-toggle="modal"
                                                                                data-bs-target="#attendance_info"
                                                                            >
                                                                                <i className="fa fa-check text-success" />
                                                                            </Link>
                                                                        ) : (
                                                                            <i className="fa fa-close text-danger" />
                                                                        )}
                                                                    </span>
                                                                    <span className="first-off">
                                                                        {status === "HD" ? (
                                                                            <Link
                                                                                to="#"
                                                                                data-bs-toggle="modal"
                                                                                data-bs-target="#attendance_info"
                                                                            >
                                                                                <i className="fa fa-check text-success" />
                                                                            </Link>
                                                                        ) : (
                                                                            <i className="fa fa-close text-danger" />
                                                                        )}
                                                                    </span>
                                                                </div>
                                                            )}
                                                        </td>
                                                    ))}
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Filter Modal */}
                    <div
                        className="modal fade"
                        id="filterModal"
                        tabIndex="-1"
                        aria-labelledby="filterModalLabel"
                        aria-hidden="true"
                    >
                        <div className="modal-dialog">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title" id="filterModalLabel">
                                        Filter Laborers
                                    </h5>
                                    <button
                                        type="button"
                                        className="btn-close"
                                        data-bs-dismiss="modal"
                                        aria-label="Close"
                                    ></button>
                                </div>
                                <div className="modal-body">
                                    <form onSubmit={handleFilterSubmit}>
                                        <div className="form-group">
                                            <label className="form-label">Laborer Name</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Enter laborer name"
                                                value={filterName}
                                                onChange={(e) => setFilterName(e.target.value)}
                                            />
                                        </div>
                                        <div className="d-flex justify-content-end">
                                            <button
                                                type="button"
                                                className="btn btn-secondary me-2"
                                                onClick={handleResetFilters}
                                            >
                                                Reset
                                            </button>
                                            <button
                                                type="button"
                                                className="btn btn-light me-2"
                                                data-bs-dismiss="modal"
                                                onClick={handleFilterCancel}
                                            >
                                                Cancel
                                            </button>
                                            <button type="submit" className="btn btn-primary">
                                                Apply
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>

                    <AttendenceModelPopup />
                </div>
            </div>
        </>
    );
};

export default LaborAttendance;