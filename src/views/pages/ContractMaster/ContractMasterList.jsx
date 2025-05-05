import React, { useState } from "react";
import Breadcrumbs from "../../../components/Breadcrumbs";
import AddContractorModal from "../../../components/modelpopup/AddContractorModal";

const ContractorMasterList = () => {
  const [contractors, setContractors] = useState([
    {
      id: 1,
      name: "XYZ Constructions",
      contactPerson: "Jane Smith",
      scopeOfWork: "Building Maintenance",
      phone: "9876543210",
      email: "xyz@construction.com",
      bankDetails: "ICICI Bank, A/C: 9876543210, IFSC: ICIC0000123",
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
    const sorted = [...contractors];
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
      <div className="content container-fluid">
        <Breadcrumbs
          maintitle="Contractor Master"
          title="Dashboard"
          subtitle="Contractor Master"
          modal="#add_contractor"
          name="Add Contractor"
        />
        <div className="row">
          <div className="col-md-12">
            <div className="table-responsive rounded">
              <div className="container-fluid">
                <div className="table-scroll-container">
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th onClick={() => requestSort("id")}>Contractor ID</th>
                        <th onClick={() => requestSort("name")}>Contractor Name</th>
                        <th onClick={() => requestSort("contactPerson")}>Contact Person</th>
                        <th onClick={() => requestSort("scopeOfWork")}>Scope of Work</th>
                        <th onClick={() => requestSort("phone")}>Phone</th>
                        <th onClick={() => requestSort("email")}>Email</th>
                        <th onClick={() => requestSort("bankDetails")}>Bank Details</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sortedData().map((contractor) => (
                        <tr key={contractor.id}>
                          <td>{contractor.id}</td>
                          <td>{contractor.name}</td>
                          <td>{contractor.contactPerson}</td>
                          <td>{contractor.scopeOfWork}</td>
                          <td>{contractor.phone}</td>
                          <td>{contractor.email}</td>
                          <td>{contractor.bankDetails}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
        <AddContractorModal />
      </div>
    </div>
  );
};

export default ContractorMasterList;