import React, { useState } from "react";
import "react-datepicker/dist/react-datepicker.css";
import { Link } from "react-router-dom";
import DeleteModal from "../../../components/modelpopup/DeleteModal";
import ShiftModelPopup from "../../../components/modelpopup/ShiftModelPopup";
import ScheduleModelPopup from "../../../components/modelpopup/ScheduleModelPopup";
import SearchBox from "../../../components/SearchBox";

const AssignShift = () => {
    const me = 1;
    const [data, setData] = useState([
        {
            id: 1,
            shift_name: "10'o clock Shift",
            min_start_time: "09:00:00 am",
            start_time: "10:00:00 am",
            max_start_time: "10:30:00 am",
            min_end_time: "06:00:00 pm",
            end_time: "07:00:00 pm",
            max_end_time: "07:00:00 pm",
            break_time: "30 mins",
        },
        {
            id: 2,
            shift_name: "10:30 shift",
            min_start_time: "10:00:00 am",
            start_time: "10:30:00 am",
            max_start_time: "11:00:00 am",
            min_end_time: "06:30:00 pm",
            end_time: "06:30:00 pm",
            max_end_time: "07:30:00 pm",
            break_time: "45 mins",
        },
        {
            id: 3,
            shift_name: "Daily Rout",
            min_start_time: "06:00:00 am",
            start_time: "06:30:00 am",
            max_start_time: "06:00:00 am",
            min_end_time: "03:00:00 pm",
            end_time: "03:30:00 pm",
            max_end_time: "04:00:00 pm",
            break_time: "60 mins",
        },
    ]);

    const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

    const requestSort = (key) => {
        let direction = "asc";
        if (sortConfig.key === key && sortConfig.direction === "asc") {
            direction = "desc";
        }
        setSortConfig({ key, direction });
    };

    const sortedData = () => {
        const sorted = [...data];
        if (!sortConfig.key) return sorted;
        return sorted.sort((a, b) => {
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
            {/* Page Wrapper */}
            <div className="page-wrapper">
                {/* Page Content */}
                <div className="content container-fluid">
                    {/* Page Header */}
                    <div className="page-header">
                        <div className="row">
                            <div className="col">
                                <h3 className="page-title">Shift List</h3>
                                <ul className="breadcrumb">
                                    <li className="breadcrumb-item">
                                        <Link to="/admin-dashboard">Dashboard</Link>
                                    </li>
                                    <li className="breadcrumb-item">
                                        <Link to="#">Employees</Link>
                                    </li>
                                    <li className="breadcrumb-item active">Shift List</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    {/* /Page Header */}
                    {/* Content Starts */}
                    <div className="row">
                        <div className="col-md-12">
                            <div className="table-responsive">
                                <SearchBox />
                                <style>
                                    {`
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
                                            text-align: center;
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
                                <div className="table-scroll-container">
                                    <table className="table table-striped">
                                        <thead>
                                            <tr>
                                                <th onClick={() => requestSort("id")}>#</th>
                                                <th onClick={() => requestSort("shift_name")}>Shift Name</th>
                                                <th onClick={() => requestSort("min_start_time")}>Min Start Time</th>
                                                <th onClick={() => requestSort("start_time")}>Start Time</th>
                                                <th onClick={() => requestSort("max_start_time")}>Max Start Time</th>
                                                <th onClick={() => requestSort("min_end_time")}>Min End Time</th>
                                                <th onClick={() => requestSort("end_time")}>End Time</th>
                                                <th onClick={() => requestSort("max_end_time")}>Max End Time</th>
                                                <th onClick={() => requestSort("break_time")}>Break Time</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {sortedData().map((record) => (
                                                <tr key={record.id}>
                                                    <td>{record.id}</td>
                                                    <td>{record.shift_name}</td>
                                                    <td>{record.min_start_time}</td>
                                                    <td>{record.start_time}</td>
                                                    <td>{record.max_start_time}</td>
                                                    <td>{record.min_end_time}</td>
                                                    <td>{record.end_time}</td>
                                                    <td>{record.max_end_time}</td>
                                                    <td>{record.break_time}</td>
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
        </>
    );
};

export default AssignShift;