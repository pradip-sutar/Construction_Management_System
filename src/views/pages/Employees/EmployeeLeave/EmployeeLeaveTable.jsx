import React, { useState } from "react";
import { Link } from "react-router-dom";

const EmployeeLeaveTable = () => {
  const [data, setData] = useState([
    {
      id: 1,
      number: "#0001",
      date: "20 June 2023",
      leavetype: "Sick Leave",
      noofdays: "05",
      remainingleave: "08",
      totalleaves: "20",
      totalleavetaken: "12",
      leavecarryforward: "08",
      status: "Approved",
    },
    {
      id: 2,
      number: "#0002",
      date: "20 Dec 2022",
      leavetype: "Emergency Leave",
      noofdays: "01",
      remainingleave: "09",
      totalleaves: "20",
      totalleavetaken: "17",
      leavecarryforward: "03",
      status: "Approved",
    },
    {
      id: 3,
      number: "#0003",
      date: "20 Dec 2022",
      leavetype: "Sick Leave",
      noofdays: "15",
      remainingleave: "05",
      totalleaves: "20",
      totalleavetaken: "15",
      leavecarryforward: "05",
      status: "Approved",
    },
    {
      id: 4,
      number: "#0004",
      date: "20 Dec 2022",
      leavetype: "Parenting Leave",
      noofdays: "03",
      remainingleave: "15",
      totalleaves: "20",
      totalleavetaken: "15",
      leavecarryforward: "05",
      status: "Approved",
    },
    {
      id: 5,
      number: "#0005",
      date: "20 Dec 2022",
      leavetype: "Sick Leave",
      noofdays: "10",
      remainingleave: "03",
      totalleaves: "20",
      totalleavetaken: "15",
      leavecarryforward: "05",
      status: "Approved",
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
    <div className="row">
      <div className="col-md-12">
        <div className="table-responsive">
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
              .btn-sm {
                padding: 5px 10px;
                font-size: 0.85rem;
              }
              .btn-outline-info {
                color: #17a2b8;
                border-color: #17a2b8;
              }
              .btn-outline-info:hover {
                background-color: #17a2b8;
                color: #fff;
              }
              .btn-outline-danger {
                color: #dc3545;
                border-color: #dc3545;
              }
              .btn-outline-danger:hover {
                background-color: #dc3545;
                color: #fff;
              }
              .btn-outline-warning {
                color: #ffc107;
                border-color: #ffc107;
              }
              .btn-outline-warning:hover {
                background-color: #ffc107;
                color: #fff;
              }
              .btn-danger {
                background-color: #dc3545;
                border-color: #dc3545;
              }
              .btn-warning {
                background-color: #ffc107;
                border-color: #ffc107;
                color: #212529;
              }
              .btn-success {
                background-color: #28a745;
                border-color: #28a745;
              }
            `}
          </style>
          <div className="table-scroll-container">
            <table className="table table-striped">
              <thead>
                <tr>
                  <th onClick={() => requestSort("date")}>Date</th>
                  <th onClick={() => requestSort("leavetype")}>Leave Type</th>
                  <th onClick={() => requestSort("noofdays")}>No.of Days</th>
                  <th onClick={() => requestSort("remainingleave")}>Remaining Leave</th>
                  <th onClick={() => requestSort("totalleaves")}>Total Leaves</th>
                  <th onClick={() => requestSort("totalleavetaken")}>Total Leave Taken</th>
                  <th onClick={() => requestSort("leavecarryforward")}>Leave Carry Forward</th>
                  <th onClick={() => requestSort("status")}>Status</th>
                </tr>
              </thead>
              <tbody>
                {sortedData().map((record) => (
                  <tr key={record.id}>
                    <td>{record.date}</td>
                    <td>
                      <button
                        className={`btn btn-outline-${
                          record.leavetype === "Emergency Leave"
                            ? "danger"
                            : record.leavetype === "Parenting Leave"
                            ? "warning"
                            : "info"
                        } btn-sm`}
                      >
                        {record.leavetype}
                      </button>
                    </td>
                    <td>
                      <span className="btn btn-danger btn-sm">{record.noofdays}</span>
                    </td>
                    <td>
                      <span className="btn btn-warning btn-sm">
                        <b>{record.remainingleave}</b>
                      </span>
                    </td>
                    <td>
                      <span className="btn btn-success btn-sm">
                        <b>{record.totalleaves}</b>
                      </span>
                    </td>
                    <td>{record.totalleavetaken}</td>
                    <td>{record.leavecarryforward}</td>
                    <td>{record.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeLeaveTable;