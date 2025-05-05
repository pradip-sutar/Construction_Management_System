import React, { useState } from "react";
import { Link } from "react-router-dom";
import EditSalaryModal from "../../../../components/modelpopup/EditSalaryModal";
import DeleteModal from "../../../../components/modelpopup/DeleteModal";

const LoanTable = () => {
  const [data, setData] = useState([
    { id: 1, loan_ID: "L-231", start_date: "12-05-2025", end_date: "23-9-2027", status: "success" },
    { id: 2, loan_ID: "L-154", start_date: "12-05-2025", end_date: "23-9-2027", status: "pending" },
    { id: 3, loan_ID: "L-098", start_date: "12-05-2025", end_date: "23-9-2027", status: "cancel" },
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
                .action-link {
                  margin: 0 5px;
                  font-size: 1rem;
                  transition: color 0.2s ease;
                }
                .action-link.edit {
                  color: #1890ff;
                }
                .action-link.delete {
                  color: red;
                }
                .action-link:hover {
                  opacity: 0.8;
                }
              `}
            </style>
            <div className="table-scroll-container">
              <table className="table table-striped">
                <thead>
                  <tr>
                    <th onClick={() => requestSort("slNo")} style={{ width: "80px" }}>Sl. No.</th>
                    <th onClick={() => requestSort("loan_ID")}>Loan ID</th>
                    <th onClick={() => requestSort("start_date")}>Start Date</th>
                    <th onClick={() => requestSort("end_date")}>End Date</th>
                    <th onClick={() => requestSort("status")}>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedData().map((record, index) => (
                    <tr key={record.id}>
                      <td>{index + 1}</td>
                      <td>{record.loan_ID}</td>
                      <td>{record.start_date}</td>
                      <td>{record.end_date}</td>
                      <td>{record.status}</td>
                      <td>
                        <Link
                          to="#"
                          data-bs-toggle="modal"
                          data-bs-target="#add_loan"
                          className="action-link edit"
                        >
                          <i className="fa fa-pencil" style={{ marginRight: 5 }} />
                        </Link>
                        <Link
                          to="#"
                          data-bs-toggle="modal"
                          data-bs-target="#delete"
                          className="action-link delete"
                        >
                          <i className="fa fa-trash" style={{ marginRight: 5 }} />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <EditSalaryModal />
      <DeleteModal Name="Delete Loan" />
    </>
  );
};

export default LoanTable;