import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import moment from 'moment';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import Breadcrumbs from '../../../components/Breadcrumbs';
import SearchBox from '../../../components/SearchBox';
import DeleteModal from '../../../components/modelpopup/DeleteModal';
import 'bootstrap/dist/css/bootstrap.min.css';

const Expenses = () => {
  const [expenses, setExpenses] = useState([
    {
      id: 'EXP001',
      category: 'Office Supplies',
      amount: 250.0,
      date: '2025-04-10',
      description: 'Purchase of stationery',
    },
    {
      id: 'EXP002',
      category: 'Travel',
      amount: 1200.0,
      date: '2025-04-15',
      description: 'Business trip to conference',
    },
    {
      id: 'EXP003',
      category: 'Utilities',
      amount: 450.0,
      date: '2025-04-20',
      description: 'Electricity bill',
    },
  ]);
  const [filteredData, setFilteredData] = useState(null);
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [selectedExpense, setSelectedExpense] = useState(null);
  const [filterCategory, setFilterCategory] = useState('');
  const [filterDateRange, setFilterDateRange] = useState([null, null]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });
  const [editForm, setEditForm] = useState({ category: '', amount: '', date: '', description: '' });

  // Reference to the Bootstrap modal instances
  const filterModalRef = useRef(null);
  const editModalRef = useRef(null);

  // Initialize Bootstrap modals when component mounts
  useEffect(() => {
    import('bootstrap/dist/js/bootstrap.bundle.min.js').then(() => {
      const filterModalElement = document.getElementById('filterModal');
      const editModalElement = document.getElementById('editModal');
      if (filterModalElement) {
        filterModalRef.current = new window.bootstrap.Modal(filterModalElement, {
          backdrop: 'static',
          keyboard: false,
        });
      }
      if (editModalElement) {
        editModalRef.current = new window.bootstrap.Modal(editModalElement, {
          backdrop: 'static',
          keyboard: false,
        });
      }
    });

    return () => {
      if (filterModalRef.current) filterModalRef.current.dispose();
      if (editModalRef.current) editModalRef.current.dispose();
    };
  }, []);

  // Show/hide modals based on state
  useEffect(() => {
    if (filterModalRef.current) {
      if (isFilterModalVisible) {
        filterModalRef.current.show();
      } else {
        filterModalRef.current.hide();
      }
    }
    if (editModalRef.current) {
      if (isEditModalVisible) {
        editModalRef.current.show();
      } else {
        editModalRef.current.hide();
      }
    }
  }, [isFilterModalVisible, isEditModalVisible]);

  // const showFilterModal = () => {
  //   setIsFilterModalVisible(true);
  // };

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    const filtered = expenses.filter((item) => {
      const categoryMatch = filterCategory
        ? item.category.toLowerCase().includes(filterCategory.toLowerCase())
        : true;
      const dateMatch =
        filterDateRange[0] && filterDateRange[1]
          ? moment(item.date).isBetween(moment(filterDateRange[0]), moment(filterDateRange[1]), 'day', '[]')
          : true;
      return categoryMatch && dateMatch;
    });
    setFilteredData(filtered);
    setIsFilterModalVisible(false);
  };

  const handleFilterCancel = () => {
    setIsFilterModalVisible(false);
  };

  const handleResetFilters = () => {
    setFilterCategory('');
    setFilterDateRange([null, null]);
    setFilteredData(null);
    setIsFilterModalVisible(false);
  };

  const showEditModal = (record) => {
    setSelectedExpense(record);
    setEditForm({
      category: record.category,
      amount: record.amount.toFixed(2),
      date: record.date,
      description: record.description,
    });
    setIsEditModalVisible(true);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    const updatedExpenses = expenses.map((expense) =>
      expense.id === selectedExpense.id
        ? {
            ...expense,
            category: editForm.category,
            amount: parseFloat(editForm.amount),
            date: editForm.date,
            description: editForm.description,
          }
        : expense
    );
    setExpenses(updatedExpenses);
    if (filteredData) {
      const updatedFilteredData = filteredData.map((expense) =>
        expense.id === selectedExpense.id
          ? {
              ...expense,
              category: editForm.category,
              amount: parseFloat(editForm.amount),
              date: editForm.date,
              description: editForm.description,
            }
          : expense
      );
      setFilteredData(updatedFilteredData);
    }
    setIsEditModalVisible(false);
    setSelectedExpense(null);
    setEditForm({ category: '', amount: '', date: '', description: '' });
  };

  const handleEditCancel = () => {
    setIsEditModalVisible(false);
    setSelectedExpense(null);
    setEditForm({ category: '', amount: '', date: '', description: '' });
  };

  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const sortedData = () => {
    const data = filteredData || expenses;
    if (!sortConfig.key) return data;
    return [...data].sort((a, b) => {
      if (sortConfig.key === 'index') {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];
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
          .action-icon {
            font-size: 1rem;
            transition: transform 0.2s ease;
            padding: 6px;
            border-radius: 4px;
          }
          .action-icon:hover {
            transform: scale(1.1);
          }
          .btn-outline-danger,
          .btn-outline-primary {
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
          maintitle="Expenses List"
          title="Dashboard"
          subtitle="Expenses"
          modal="#add_item"
          name="Add Expense"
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
          <div className="col-md-12">
            <div className="table-responsive rounded">
              <div className="container-fluid">
                <div className="table-scroll-container">
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th onClick={() => requestSort('index')}>Sr No</th>
                        <th onClick={() => requestSort('id')}>ID</th>
                        <th onClick={() => requestSort('category')}>Category</th>
                        <th onClick={() => requestSort('amount')}>Amount</th>
                        <th onClick={() => requestSort('date')}>Date</th>
                        <th onClick={() => requestSort('description')}>Description</th>
                        <th className="action-column">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sortedData().map((record, index) => (
                        <tr key={record.id}>
                          <td>{index + 1}</td>
                          <td>{record.id}</td>
                          <td>{record.category}</td>
                          <td>${record.amount.toFixed(2)}</td>
                          <td>{record.date}</td>
                          <td>{record.description}</td>
                          <td className="action-column">
                            <div className="d-flex justify-content-center">
                              <Link
                                to="#"
                                className="action-icon text-danger btn btn-sm btn-outline-danger"
                                data-bs-toggle="modal"
                                data-bs-target="#delete"
                                title="Delete Expense"
                              >
                                <i className="fa fa-trash" />
                              </Link>
                              <Link
                                to="#"
                                className="action-icon text-primary btn btn-sm btn-outline-primary"
                                onClick={() => showEditModal(record)}
                                title="Edit Expense"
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
                  Filter Expenses
                </h5>
                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <div className="modal-body">
                <form onSubmit={handleFilterSubmit}>
                  <div className="form-group">
                    <label className="form-label">Category</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter category"
                      value={filterCategory}
                      onChange={(e) => setFilterCategory(e.target.value)}
                    />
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

        {/* Edit Modal */}
        <div
          className="modal fade"
          id="editModal"
          tabIndex="-1"
          aria-labelledby="editModalLabel"
          aria-hidden="true"
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title" id="editModalLabel">
                  Edit Expense
                </h5>
                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <div className="modal-body">
                {selectedExpense && (
                  <form onSubmit={handleEditSubmit}>
                    <div className="form-group">
                      <label className="form-label">Category</label>
                      <input
                        type="text"
                        className="form-control"
                        value={editForm.category}
                        onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Amount ($)</label>
                      <input
                        type="number"
                        className="form-control"
                        value={editForm.amount}
                        onChange={(e) => setEditForm({ ...editForm, amount: e.target.value })}
                        min="0"
                        step="0.01"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Date</label>
                      <input
                        type="date"
                        className="form-control"
                        value={editForm.date}
                        onChange={(e) => setEditForm({ ...editForm, date: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Description</label>
                      <input
                        type="text"
                        className="form-control"
                        value={editForm.description}
                        onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                        required
                      />
                    </div>
                    <div className="d-flex justify-content-end">
                      <button
                        type="button"
                        className="btn btn-light me-2"
                        data-bs-dismiss="modal"
                        onClick={handleEditCancel}
                      >
                        Cancel
                      </button>
                      <button type="submit" className="btn btn-primary">
                        Save Changes
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>

        <DeleteModal Name="Delete Expense" />
      </div>
    </div>
  );
};

export default Expenses;