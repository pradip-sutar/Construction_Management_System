import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Breadcrumbs from '../../../components/Breadcrumbs';
import SearchBox from '../../../components/SearchBox';
import DeleteModal from '../../../components/modelpopup/DeleteModal';
import moment from 'moment';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { Button, Modal } from 'react-bootstrap';

const AccountingList = () => {
  const [invoices, setInvoices] = useState([
    {
      id: 'INV001',
      supplierName: 'Tech Supplies Inc',
      invoiceNo: 'TS1234',
      invoiceDate: '2025-04-15',
      invoiceAmount: 1500.00,
      paymentMade: 1000.00,
      balanceDue: 500.00,
      paymentStatus: 'Partial'
    },
    {
      id: 'INV002',
      supplierName: 'Global Traders',
      invoiceNo: 'GT5678',
      invoiceDate: '2025-04-20',
      invoiceAmount: 2300.00,
      paymentMade: 2300.00,
      balanceDue: 0.00,
      paymentStatus: 'Paid'
    },
    {
      id: 'INV003',
      supplierName: 'Office Solutions',
      invoiceNo: 'OS9012',
      invoiceDate: '2025-04-25',
      invoiceAmount: 800.00,
      paymentMade: 0.00,
      balanceDue: 800.00,
      paymentStatus: 'Pending'
    }
  ]);
  const [filteredData, setFilteredData] = useState(null);
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
  const [isPaymentModalVisible, setIsPaymentModalVisible] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [remainingAmount, setRemainingAmount] = useState(0);
  const [filterSupplierName, setFilterSupplierName] = useState('');
  const [filterPaymentStatus, setFilterPaymentStatus] = useState('');
  const [filterDateRange, setFilterDateRange] = useState([null, null]);
  const [paymentAmount, setPaymentAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

  const showFilterModal = () => {
    setIsFilterModalVisible(true);
  };

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    const filtered = invoices.filter((item) => {
      const supplierMatch = filterSupplierName
        ? item.supplierName.toLowerCase().includes(filterSupplierName.toLowerCase())
        : true;
      const statusMatch = filterPaymentStatus ? item.paymentStatus === filterPaymentStatus : true;
      const dateMatch = filterDateRange[0] && filterDateRange[1]
        ? moment(item.invoiceDate).isBetween(
          moment(filterDateRange[0]),
          moment(filterDateRange[1]),
          'day',
          '[]'
        )
        : true;
      return supplierMatch && statusMatch && dateMatch;
    });
    setFilteredData(filtered);
    setIsFilterModalVisible(false);
  };

  const handleFilterCancel = () => {
    setIsFilterModalVisible(false);
  };

  const handleResetFilters = () => {
    setFilterSupplierName('');
    setFilterPaymentStatus('');
    setFilterDateRange([null, null]);
    setFilteredData(null);
    setIsFilterModalVisible(false);
  };

  const showPaymentModal = (record) => {
    setSelectedInvoice(record);
    setIsPaymentModalVisible(true);
    setRemainingAmount(record.balanceDue);
    setPaymentAmount('');
    setPaymentMethod('');
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    const paymentValue = parseFloat(paymentAmount);
    if (!paymentMethod) {
      alert('Please select a payment method');
      return;
    }
    if (!paymentAmount || paymentValue <= 0 || paymentValue > selectedInvoice.balanceDue) {
      alert('Payment amount must be between 0 and the balance due');
      return;
    }
    const updatedInvoices = invoices.map((invoice) =>
      invoice.id === selectedInvoice.id
        ? {
          ...invoice,
          paymentMade: invoice.paymentMade + paymentValue,
          balanceDue: invoice.balanceDue - paymentValue,
          paymentStatus:
            invoice.balanceDue - paymentValue <= 0
              ? 'Paid'
              : invoice.paymentMade + paymentValue > 0
                ? 'Partial'
                : 'Pending',
        }
        : invoice
    );
    setInvoices(updatedInvoices);
    if (filteredData) {
      const updatedFilteredData = filteredData.map((invoice) =>
        invoice.id === selectedInvoice.id
          ? {
            ...invoice,
            paymentMade: invoice.paymentMade + paymentValue,
            balanceDue: invoice.balanceDue - paymentValue,
            paymentStatus:
              invoice.balanceDue - paymentValue <= 0
                ? 'Paid'
                : invoice.paymentMade + paymentValue > 0
                  ? 'Partial'
                  : 'Pending',
          }
          : invoice
      );
      setFilteredData(updatedFilteredData);
    }
    setIsPaymentModalVisible(false);
    setPaymentAmount('');
    setPaymentMethod('');
    setRemainingAmount(0);
  };

  const handlePaymentCancel = () => {
    setIsPaymentModalVisible(false);
    setPaymentAmount('');
    setPaymentMethod('');
    setRemainingAmount(0);
  };

  const handlePaymentAmountChange = (e) => {
    const value = e.target.value;
    setPaymentAmount(value);
    const paymentValue = parseFloat(value);
    if (value && paymentValue > 0 && paymentValue <= selectedInvoice.balanceDue) {
      setRemainingAmount(selectedInvoice.balanceDue - paymentValue);
    } else {
      setRemainingAmount(selectedInvoice.balanceDue);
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
    const data = filteredData || invoices;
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

  const getStatusColor = (status) => {
    switch (status) {
      case 'Paid':
        return 'badge bg-success';
      case 'Partial':
        return 'badge bg-warning';
      case 'Pending':
        return 'badge bg-danger';
      default:
        return 'badge bg-secondary';
    }
  };

  return (
    <div className="page-wrapper mt-2">
      <style>
        {`
          // .page-wrapper {
          //   background: linear-gradient(135deg, #f7f9fc 0%, #e9ecef 100%);
          //   min-height: 100vh;
          //   padding: 2.5rem 0;
          // }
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
          // .table thead th.action-column {
          //   background: #0056b3;
          //   border-left: 1px solid #004085;
          //   position: sticky;
          //   right: 0;
          //   z-index: 2;
          // }
          .table tbody td {
            padding: 14px 16px;
            font-size: 0.95rem;
            color: #333;
            transition: background 0.2s ease;
            border-bottom: 1px solid #e9ecef;
          }
          // .table tbody td.action-column {
          //   border-left: 1px solid #e9ecef;
          //   background: #f8f9fa;
          //   position: sticky;
          //   right: 0;
          //   text-align: center;
          // }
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
            padding: 4px 10px;
            border-radius: 12px;
            font-size: 0.85rem;
            font-weight: 500;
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
          .payment-details {
            background: #f8f9fa;
            padding: 1.5rem;
            border-radius: 8px;
            margin-bottom: 1.5rem;
            border: 1px solid #e9ecef;
          }
          .payment-details p {
            margin: 0.5rem 0;
            font-size: 0.95rem;
            display: flex;
            justify-content: space-between;
          }
          .payment-details p strong {
            flex: 1;
          }
          .payment-details p span {
            flex: 1;
            text-align: right;
          }
          .payment-summary {
            background: #e6f3ff;
            padding: 1rem;
            border-radius: 8px;
            margin-top: 1rem;
          }
          .payment-summary p {
            margin: 0.5rem 0;
            font-size: 0.95rem;
            display: flex;
            justify-content: space-between;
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
        `}
      </style>
      <div className="content container-fluid">
        {/* Page Header */}
        <Breadcrumbs
          maintitle="Invoice List"
          title="Dashboard"
          subtitle="Accounting"
          modal="#add_item"
          name="Add Invoice"
        />

        <div className="row mb-3">
          <div className="d-flex justify-content-between ">
            <SearchBox />
            <button className="filter-btn" data-bs-toggle="modal" data-bs-target="#filterModal">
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
                        <th onClick={() => requestSort('index')}>Sr No</th>
                        <th onClick={() => requestSort('id')}>ID</th>
                        <th onClick={() => requestSort('supplierName')}>Supplier Name</th>
                        <th onClick={() => requestSort('invoiceNo')}>Invoice No</th>
                        <th onClick={() => requestSort('invoiceDate')}>Invoice Date</th>
                        <th onClick={() => requestSort('invoiceAmount')}>Invoice Amount</th>
                        <th onClick={() => requestSort('paymentMade')}>Payment Made</th>
                        <th onClick={() => requestSort('balanceDue')}>Balance Due</th>
                        <th onClick={() => requestSort('paymentStatus')}>Payment Status</th>
                        <th className="action-column">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sortedData().map((record, index) => (
                        <tr key={record.id}>
                          <td>{index + 1}</td>
                          <td>{record.id}</td>
                          <td>{record.supplierName}</td>
                          <td>{record.invoiceNo}</td>
                          <td>{record.invoiceDate}</td>
                          <td>${record.invoiceAmount.toFixed(2)}</td>
                          <td>${record.paymentMade.toFixed(2)}</td>
                          <td>${record.balanceDue.toFixed(2)}</td>
                          <td>
                            <span className={getStatusColor(record.paymentStatus)}>
                              {record.paymentStatus}
                            </span>
                          </td>
                          <td className="action-column">
                            <div className="d-flex justify-content-center">
                              <Link
                                to="#"
                                className="action-icon text-success btn btn-sm btn-outline-success"
                                onClick={() => showPaymentModal(record)}
                                title="Make Payment"
                              >
                                <i className="fa fa-money-bill-wave" />
                              </Link>
                              <Link
                                to="#"
                                className="action-icon text-danger btn btn-sm btn-outline-danger"
                                data-bs-toggle="modal"
                                data-bs-target="#delete"
                                title="Delete Invoice"
                              >
                                <i className="fa fa-trash" />
                              </Link>
                              <Link
                                to="#"
                                className="action-icon text-primary btn btn-sm btn-outline-primary"
                                data-bs-toggle="modal"
                                data-bs-target="#edit_item"
                                title="Edit Invoice"
                              >
                                <i className="fa fa-edit" />
                              </Link>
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
        <div className="modal fade" id="filterModal" tabIndex="-1" aria-labelledby="filterModalLabel" aria-hidden="true">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title" id="filterModalLabel">Filter Invoices</h5>
                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <div className="modal-body">
                <form onSubmit={handleFilterSubmit}>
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
                    <label className="form-label">Payment Status</label>
                    <select
                      className="form-select"
                      value={filterPaymentStatus}
                      onChange={(e) => setFilterPaymentStatus(e.target.value)}
                    >
                      <option value="">Select status</option>
                      <option value="Paid">Paid</option>
                      <option value="Partial">Partial</option>
                      <option value="Pending">Pending</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Invoice Date Range</label>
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
                    <button type="button" className="btn btn-secondary me-2" onClick={handleResetFilters}>
                      Reset
                    </button>
                    <button type="button" className="btn btn-light me-2" data-bs-dismiss="modal" onClick={handleFilterCancel}>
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

        {/* Payment Modal */}
        <Modal
          show={isPaymentModalVisible}
          onHide={handlePaymentCancel}
          centered
          backdrop="static"
          keyboard={false}
        >
          <Modal.Header closeButton>
            <Modal.Title>Make Payment</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {selectedInvoice && (
              <form onSubmit={handlePaymentSubmit}>
                <div className="payment-details">
                  <p>
                    <strong>Supplier Name:</strong> <span>{selectedInvoice.supplierName}</span>
                  </p>
                  <p>
                    <strong>Invoice No:</strong> <span>{selectedInvoice.invoiceNo}</span>
                  </p>
                  <p>
                    <strong>Invoice Amount:</strong>{' '}
                    <span>${selectedInvoice.invoiceAmount.toFixed(2)}</span>
                  </p>
                  <p>
                    <strong>Payment Made:</strong>{' '}
                    <span>${selectedInvoice.paymentMade.toFixed(2)}</span>
                  </p>
                  <p>
                    <strong>Balance Due:</strong> <span>${selectedInvoice.balanceDue.toFixed(2)}</span>
                  </p>
                  <p>
                    <strong>Payment Status:</strong> <span>{selectedInvoice.paymentStatus}</span>
                  </p>
                </div>
                <div className="form-group">
                  <label className="form-label">Payment Method</label>
                  <select
                    className="form-select"
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    required
                  >
                    <option value="">Select payment method</option>
                    <option value="Cash">Cash</option>
                    <option value="Credit Card">Credit Card</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Payment Amount ($)</label>
                  <input
                    type="number"
                    className="form-control"
                    min="0"
                    max={selectedInvoice.balanceDue}
                    step="0.01"
                    placeholder="Enter payment amount"
                    value={paymentAmount}
                    onChange={handlePaymentAmountChange}
                    required
                  />
                </div>
                <div className="payment-summary">
                  <p>
                    <strong>Remaining Balance After Payment:</strong>{' '}
                    <span>${remainingAmount.toFixed(2)}</span>
                  </p>
                  <p>
                    <strong>New Payment Status:</strong>{' '}
                    <span>
                      {remainingAmount <= 0
                        ? 'Paid'
                        : selectedInvoice.paymentMade + (parseFloat(paymentAmount) || 0) > 0
                          ? 'Partial'
                          : 'Pending'}
                    </span>
                  </p>
                </div>
                <div className="d-flex justify-content-end">
                  <Button variant="light" className="me-2" onClick={handlePaymentCancel}>
                    Cancel
                  </Button>
                  <Button type="submit" variant="primary">
                    Make Payment
                  </Button>
                </div>
              </form>
            )}
          </Modal.Body>
        </Modal>

        <DeleteModal Name="Delete Invoice" />
      </div>

      {/* Bootstrap Modal Trigger */}
      {isPaymentModalVisible && (
        <script>
          {`
            var paymentModal = new bootstrap.Modal(document.getElementById('paymentModal'));
            paymentModal.show();
          `}
        </script>
      )}
      {isFilterModalVisible && (
        <script>
          {`
            var filterModal = new bootstrap.Modal(document.getElementById('filterModal'));
            filterModal.show();
          `}
        </script>
      )}
    </div>
  );
};

export default AccountingList;