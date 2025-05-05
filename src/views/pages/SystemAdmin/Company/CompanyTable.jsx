import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import DeleteModal from '../../../../components/modelpopup/DeleteModal';

const CompanyTable = () => {
  const [companies, setCompanies] = useState([
    {
      id: 1,
      name: 'Vichaar Lab',
      email: 'vichaarlab@example.com',
      companyid: '0001',
      incorporation_no: '59698',
    },
  ]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const sortedData = () => {
    const data = companies;
    if (!sortConfig.key) return data;
    return [...data].sort((a, b) => {
      if (sortConfig.key === 'index') {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];
      if (typeof aValue === 'string') {
        return sortConfig.direction === 'asc'
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }
      return sortConfig.direction === 'asc' ? aValue - bValue : bValue - aValue;
    });
  };

  return (
    <div >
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
          .btn-outline-primary, .btn-outline-danger {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 32px;
            height: 32px;
            padding: 0;
            margin: 0 4px;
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
      <div className="table-responsive rounded">
        <div className="table-scroll-container">
          <table className="table table-striped">
            <thead>
              <tr>
                <th onClick={() => requestSort('index')}>Sl No</th>
                <th onClick={() => requestSort('name')}>Name</th>
                <th onClick={() => requestSort('companyid')}>Company ID</th>
                <th onClick={() => requestSort('email')}>Email</th>
                <th onClick={() => requestSort('incorporation_no')}>Incorporation No</th>
                <th className="action-column">Action</th>
              </tr>
            </thead>
            <tbody>
              {sortedData().map((record, index) => (
                <tr key={record.id}>
                  <td>{index + 1}</td>
                  <td><strong>{record.name}</strong></td>
                  <td>{record.companyid}</td>
                  <td><a href={`mailto:${record.email}`}>{record.email}</a></td>
                  <td>{record.incorporation_no}</td>
                  <td className="action-column">
                    <div className="d-flex justify-content-center">
                      <Link
                        to="#"
                        className="action-icon text-primary btn btn-sm btn-outline-primary"
                        data-bs-toggle="modal"
                        data-bs-target="#add_company"
                        title="Edit Company"
                      >
                        <i className="fa fa-edit" />
                      </Link>
                      <Link
                        to="#"
                        className="action-icon text-danger btn btn-sm btn-outline-danger"
                        data-bs-toggle="modal"
                        data-bs-target="#delete"
                        title="Delete Company"
                      >
                        <i className="fa fa-trash" />
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <DeleteModal Name="Delete Company" />
    </div>
  );
};

export default CompanyTable;