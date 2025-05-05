import React, { useState, useEffect, useRef } from 'react';
import Breadcrumbs from '../../../components/Breadcrumbs';
import SearchBox from '../../../components/SearchBox';
import 'bootstrap/dist/css/bootstrap.min.css';

const LocalPurchesApprovals = () => {
  const [data, setData] = useState([
    {
      key: '1',
      entryNo: 'EN-001',
      purchaseDate: '2025-05-01',
      projectName: 'Project Alpha',
      itemName: 'Cement Bag',
      quantity: 100,
      unitRate: 10.5,
      totalAmount: 1050,
      supplierName: 'ABC Suppliers',
      status: 'Pending',
    },
    {
      key: '2',
      entryNo: 'EN-002',
      purchaseDate: '2025-05-02',
      projectName: 'Project Beta',
      itemName: 'Steel Rod',
      quantity: 50,
      unitRate: 20.0,
      totalAmount: 1000,
      supplierName: 'XYZ Traders',
      status: 'Pending',
    },
    {
      key: '3',
      entryNo: 'EN-003',
      purchaseDate: '2025-05-03',
      projectName: 'Project Gamma',
      itemName: 'Bricks',
      quantity: 1000,
      unitRate: 0.5,
      totalAmount: 500,
      supplierName: 'Local Mart',
      status: 'Pending',
    },
  ]);
  const [filteredData, setFilteredData] = useState(null);
  const [filterProjectName, setFilterProjectName] = useState('');
  const [filterItemName, setFilterItemName] = useState('');
  const [filterSupplierName, setFilterSupplierName] = useState('');
  const [filterDateRange, setFilterDateRange] = useState([null, null]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

  // Reference for Bootstrap filter modal
  const filterModalRef = useRef(null);

  // Initialize Bootstrap modal
  useEffect(() => {
    let mounted = true;

    import('bootstrap/dist/js/bootstrap.bundle.min.js')
      .then((bootstrap) => {
        if (mounted) {
          const filterModalElement = document.getElementById('filterModal');
          if (filterModalElement && !filterModalRef.current) {
            filterModalRef.current = new bootstrap.Modal(filterModalElement, {
              backdrop: 'static',
              keyboard: false,
            });
          }
        }
      })
      .catch((err) => {
        console.error('Failed to load Bootstrap JS:', err);
      });

    return () => {
      mounted = false;
      if (filterModalRef.current) {
        filterModalRef.current.dispose();
        filterModalRef.current = null;
      }
    };
  }, []);

  // Control filter modal visibility
  useEffect(() => {
    if (filterModalRef.current) {
      if (filterProjectName || filterItemName || filterSupplierName || filterDateRange[0]) {
        filterModalRef.current.show();
      } else {
        filterModalRef.current.hide();
      }
    } else {
      console.warn('filterModalRef is not initialized');
    }
  }, [filterProjectName, filterItemName, filterSupplierName, filterDateRange]);

  const handleStatusChange = (recordKey, status) => {
    console.log(`Updating status for key ${recordKey} to ${status}`); // Debug log
    const updatedData = data.map((item) =>
      item.key === recordKey ? { ...item, status } : item
    );
    setData(updatedData);
    if (filteredData) {
      const updatedFilteredData = filteredData.map((item) =>
        item.key === recordKey ? { ...item, status } : item
      );
      setFilteredData(updatedFilteredData);
    }
  };

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    console.log('Applying filters:', { filterProjectName, filterItemName, filterSupplierName, filterDateRange }); // Debug log
    const filtered = data.filter((item) => {
      const projectNameMatch = filterProjectName
        ? item.projectName.toLowerCase().includes(filterProjectName.toLowerCase())
        : true;
      const itemNameMatch = filterItemName
        ? item.itemName.toLowerCase().includes(filterItemName.toLowerCase())
        : true;
      const supplierNameMatch = filterSupplierName
        ? item.supplierName.toLowerCase().includes(filterSupplierName.toLowerCase())
        : true;
      const dateMatch =
        filterDateRange[0] && filterDateRange[1]
          ? new Date(item.purchaseDate) >= new Date(filterDateRange[0]) &&
            new Date(item.purchaseDate) <= new Date(filterDateRange[1])
          : true;
      return projectNameMatch && itemNameMatch && supplierNameMatch && dateMatch;
    });
    setFilteredData(filtered);
    setFilterProjectName('');
    setFilterItemName('');
    setFilterSupplierName('');
    setFilterDateRange([null, null]);
    if (filterModalRef.current) {
      filterModalRef.current.hide();
    }
  };

  const handleFilterCancel = () => {
    setFilterProjectName('');
    setFilterItemName('');
    setFilterSupplierName('');
    setFilterDateRange([null, null]);
    setFilteredData(null);
    if (filterModalRef.current) {
      filterModalRef.current.hide();
    }
  };

  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const sortedData = () => {
    const dataToSort = filteredData || data;
    if (!sortConfig.key) return dataToSort;
    return [...dataToSort].sort((a, b) => {
      if (sortConfig.key === 'slno') {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      const aValue =
        sortConfig.key === 'quantity' || sortConfig.key === 'unitRate' || sortConfig.key === 'totalAmount'
          ? parseFloat(a[sortConfig.key])
          : sortConfig.key === 'purchaseDate'
          ? new Date(a[sortConfig.key])
          : a[sortConfig.key];
      const bValue =
        sortConfig.key === 'quantity' || sortConfig.key === 'unitRate' || sortConfig.key === 'totalAmount'
          ? parseFloat(b[sortConfig.key])
          : sortConfig.key === 'purchaseDate'
          ? new Date(b[sortConfig.key])
          : b[sortConfig.key];
      if (typeof aValue === 'string') {
        return sortConfig.direction === 'asc' ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
      }
      return sortConfig.direction === 'asc' ? aValue - bValue : bValue - aValue;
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
          .form-control,
          .form-select {
            font-size: 0.95rem;
            border-radius: 6px;
          }
          .form-label {
            font-weight: 500;
            color: #333;
            margin-bottom: 0.5rem;
          }
          .action-column {
            min-width: 150px;
          }
          .status-select {
            font-size: 0.9rem;
            padding: 4px 8px;
            border-radius: 4px;
            width: 120px;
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
          maintitle="Local Purchase Approvals"
          title="Dashboard"
          subtitle="Local Purchase Approvals"
          modal="#add_purchase_approval"
          name="Add Purchase Approval"
        />

        <div className="row mb-3">
          <div className="col-md-12 d-flex justify-content-between align-items-center">
            <SearchBox />
            <button className="filter-btn" onClick={() => filterModalRef.current?.show()}>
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
                        <th onClick={() => requestSort('slno')}>Sl No</th>
                        <th onClick={() => requestSort('entryNo')}>Entry No</th>
                        <th onClick={() => requestSort('purchaseDate')}>Purchase Date</th>
                        <th onClick={() => requestSort('projectName')}>Project Name</th>
                        <th onClick={() => requestSort('itemName')}>Item Name</th>
                        <th onClick={() => requestSort('quantity')}>Quantity</th>
                        <th onClick={() => requestSort('unitRate')}>Unit Rate</th>
                        <th onClick={() => requestSort('totalAmount')}>Total Amount</th>
                        <th onClick={() => requestSort('supplierName')}>Supplier Name</th>
                        <th className="action-column">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sortedData().map((record, index) => (
                        <tr key={record.key}>
                          <td>{index + 1}</td>
                          <td>{record.entryNo}</td>
                          <td>{record.purchaseDate}</td>
                          <td>{record.projectName}</td>
                          <td>{record.itemName}</td>
                          <td>{record.quantity}</td>
                          <td>{record.unitRate}</td>
                          <td>{record.totalAmount}</td>
                          <td>{record.supplierName}</td>
                          <td className="action-column">
                            <select
                              className="form-select status-select"
                              value={record.status}
                              onChange={(e) => handleStatusChange(record.key, e.target.value)}
                            >
                              <option value="Pending">Pending</option>
                              <option value="Approved">Approved</option>
                              <option value="Cancel">Cancel</option>
                            </select>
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
                  Filter Purchase Approvals
                </h5>
                <button type="button" className="btn-close" onClick={handleFilterCancel} aria-label="Close"></button>
              </div>
              <div className="modal-body">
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
                    <label className="form-label">Item Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter item name"
                      value={filterItemName}
                      onChange={(e) => setFilterItemName(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Supplier Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter supplier name"
                      value={filterSupplierName}
                      onChange={(e) => setFilterSupplierName(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Purchase Date Range</label>
                    <div className="d-flex">
                      <input
                        type="date"
                        className="form-control"
                        value={filterDateRange[0] || ''}
                        onChange={(e) => setFilterDateRange([e.target.value || null, filterDateRange[1]])}
                      />
                      <input
                        type="date"
                        className="form-control ms-2"
                        value={filterDateRange[1] || ''}
                        onChange={(e) => setFilterDateRange([filterDateRange[0], e.target.value || null])}
                      />
                    </div>
                  </div>
                  <div className="d-flex justify-content-end">
                    <button type="button" className="btn btn-secondary me-2" onClick={handleFilterCancel}>
                      Reset
                    </button>
                    <button
                      type="button"
                      className="btn btn-light me-2"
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
      </div>
    </div>
  );
};

export default LocalPurchesApprovals;