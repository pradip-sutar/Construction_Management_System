
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import moment from 'moment';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import Breadcrumbs from '../../../components/Breadcrumbs';
import SearchBox from '../../../components/SearchBox';
import DeleteModal from '../../../components/modelpopup/DeleteModal';
import 'bootstrap/dist/css/bootstrap.min.css';

const IssueRegister = () => {
  const [data, setData] = useState([
    {
      key: '1',
      date: '2025-05-03',
      time: '10:30',
      issuedBy: 'John Doe',
      issuedTo: 'Site A',
      work: 'Foundation Work',
      workId: 'FW-1001',
      material: 'Cement',
      quantity: 50,
    },
    {
      key: '2',
      date: '2025-05-03',
      time: '12:00',
      issuedBy: 'Jane Smith',
      issuedTo: 'Site B',
      work: 'Masonry',
      workId: 'MS-202',
      material: 'Bricks',
      quantity: 500,
    },
  ]);
  const [filteredData, setFilteredData] = useState(null);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [editForm, setEditForm] = useState({
    date: '',
    time: '',
    issuedBy: '',
    issuedTo: '',
    work: '',
    workId: '',
    material: '',
    quantity: '',
  });
  const [filterIssuedBy, setFilterIssuedBy] = useState('');
  const [filterIssuedTo, setFilterIssuedTo] = useState('');
  const [filterMaterial, setFilterMaterial] = useState('');
  const [filterDateRange, setFilterDateRange] = useState([null, null]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

  // References for Bootstrap modals
  const filterModalRef = useRef(null);
  const editModalRef = useRef(null);

  // Initialize Bootstrap modals
  useEffect(() => {
    let mounted = true;

    import('bootstrap/dist/js/bootstrap.bundle.min.js')
      .then((bootstrap) => {
        if (mounted) {
          const filterModalElement = document.getElementById('filterModal');
          const editModalElement = document.getElementById('editModal');

          if (filterModalElement && !filterModalRef.current) {
            filterModalRef.current = new bootstrap.Modal(filterModalElement, {
              backdrop: 'static',
              keyboard: false,
            });
          }
          if (editModalElement && !editModalRef.current) {
            editModalRef.current = new bootstrap.Modal(editModalElement, {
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
      if (editModalRef.current) {
        editModalRef.current.dispose();
        editModalRef.current = null;
      }
    };
  }, []);

  // Control modal visibility
  useEffect(() => {
    if (filterModalRef.current) {
      if (filterIssuedBy || filterIssuedTo || filterMaterial || filterDateRange[0]) {
        filterModalRef.current.show();
      } else {
        filterModalRef.current.hide();
      }
    } else {
      console.warn('filterModalRef is not initialized');
    }

    if (editModalRef.current) {
      if (isEditModalVisible) {
        editModalRef.current.show();
      } else {
        editModalRef.current.hide();
      }
    } else {
      console.warn('editModalRef is not initialized');
    }
  }, [isEditModalVisible, filterIssuedBy, filterIssuedTo, filterMaterial, filterDateRange]);

  const showEditModal = (record) => {
    console.log('Opening edit modal:', record); // Debug log
    setSelectedRecord(record);
    setEditForm({
      date: record.date,
      time: record.time,
      issuedBy: record.issuedBy,
      issuedTo: record.issuedTo,
      work: record.work,
      workId: record.workId,
      material: record.material,
      quantity: record.quantity.toString(),
    });
    setIsEditModalVisible(true);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    console.log('Submitting edit:', editForm); // Debug log
    const updatedData = data.map((item) =>
      item.key === selectedRecord.key
        ? {
            ...item,
            date: editForm.date,
            time: editForm.time,
            issuedBy: editForm.issuedBy,
            issuedTo: editForm.issuedTo,
            work: editForm.work,
            workId: editForm.workId,
            material: editForm.material,
            quantity: parseFloat(editForm.quantity),
          }
        : item
    );
    setData(updatedData);
    if (filteredData) {
      const updatedFilteredData = filteredData.map((item) =>
        item.key === selectedRecord.key
          ? {
              ...item,
              date: editForm.date,
              time: editForm.time,
              issuedBy: editForm.issuedBy,
              issuedTo: editForm.issuedTo,
              work: editForm.work,
              workId: editForm.workId,
              material: editForm.material,
              quantity: parseFloat(editForm.quantity),
            }
          : item
      );
      setFilteredData(updatedFilteredData);
    }
    setIsEditModalVisible(false);
    setSelectedRecord(null);
    setEditForm({
      date: '',
      time: '',
      issuedBy: '',
      issuedTo: '',
      work: '',
      workId: '',
      material: '',
      quantity: '',
    });
  };

  const handleEditCancel = () => {
    setIsEditModalVisible(false);
    setSelectedRecord(null);
    setEditForm({
      date: '',
      time: '',
      issuedBy: '',
      issuedTo: '',
      work: '',
      workId: '',
      material: '',
      quantity: '',
    });
  };

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    console.log('Applying filters:', { filterIssuedBy, filterIssuedTo, filterMaterial, filterDateRange }); // Debug log
    const filtered = data.filter((item) => {
      const issuedByMatch = filterIssuedBy
        ? item.issuedBy.toLowerCase().includes(filterIssuedBy.toLowerCase())
        : true;
      const issuedToMatch = filterIssuedTo
        ? item.issuedTo.toLowerCase().includes(filterIssuedTo.toLowerCase())
        : true;
      const materialMatch = filterMaterial
        ? item.material.toLowerCase().includes(filterMaterial.toLowerCase())
        : true;
      const dateMatch =
        filterDateRange[0] && filterDateRange[1]
          ? moment(item.date).isBetween(moment(filterDateRange[0]), moment(filterDateRange[1]), 'day', '[]')
          : true;
      return issuedByMatch && issuedToMatch && materialMatch && dateMatch;
    });
    setFilteredData(filtered);
    setFilterIssuedBy('');
    setFilterIssuedTo('');
    setFilterMaterial('');
    setFilterDateRange([null, null]);
  };

  const handleFilterCancel = () => {
    setFilterIssuedBy('');
    setFilterIssuedTo('');
    setFilterMaterial('');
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
      const aValue = sortConfig.key === 'quantity' ? parseFloat(a[sortConfig.key]) : a[sortConfig.key];
      const bValue = sortConfig.key === 'quantity' ? parseFloat(b[sortConfig.key]) : b[sortConfig.key];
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
          maintitle="Issue Register"
          title="Dashboard"
          subtitle="Issue Register"
          modal="#add_item"
          name="Add Issue"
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
                        <th onClick={() => requestSort('date')}>Date</th>
                        <th onClick={() => requestSort('time')}>Time</th>
                        <th onClick={() => requestSort('issuedBy')}>Issued By</th>
                        <th onClick={() => requestSort('issuedTo')}>Issued To</th>
                        <th onClick={() => requestSort('work')}>Work</th>
                        <th onClick={() => requestSort('workId')}>Work ID</th>
                        <th onClick={() => requestSort('material')}>Material</th>
                        <th onClick={() => requestSort('quantity')}>Quantity</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sortedData().map((record, index) => (
                        <tr key={record.key}>
                          <td>{index + 1}</td>
                          <td>{record.date}</td>
                          <td>{record.time}</td>
                          <td>{record.issuedBy}</td>
                          <td>{record.issuedTo}</td>
                          <td>{record.work}</td>
                          <td>{record.workId}</td>
                          <td>{record.material}</td>
                          <td>{record.quantity}</td>
                         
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
                  Filter Issues
                </h5>
                <button type="button" className="btn-close" onClick={handleFilterCancel} aria-label="Close"></button>
              </div>
              <div className="modal-body">
                <form onSubmit={handleFilterSubmit}>
                  <div className="form-group">
                    <label className="form-label">Issued By</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter issued by"
                      value={filterIssuedBy}
                      onChange={(e) => setFilterIssuedBy(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Issued To</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter issued to"
                      value={filterIssuedTo}
                      onChange={(e) => setFilterIssuedTo(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Material</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter material"
                      value={filterMaterial}
                      onChange={(e) => setFilterMaterial(e.target.value)}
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
                  Edit Issue
                </h5>
                <button type="button" className="btn-close" onClick={handleEditCancel} aria-label="Close"></button>
              </div>
              <div className="modal-body">
                {selectedRecord && (
                  <form onSubmit={handleEditSubmit}>
                    <div className="form-group">
                      <label className="form-label">Date <span className="text-danger">*</span></label>
                      <input
                        type="date"
                        className="form-control"
                        value={editForm.date}
                        onChange={(e) => setEditForm({ ...editForm, date: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Time <span className="text-danger">*</span></label>
                      <input
                        type="time"
                        className="form-control"
                        value={editForm.time}
                        onChange={(e) => setEditForm({ ...editForm, time: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Issued By <span className="text-danger">*</span></label>
                      <input
                        type="text"
                        className="form-control"
                        value={editForm.issuedBy}
                        onChange={(e) => setEditForm({ ...editForm, issuedBy: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Issued To <span className="text-danger">*</span></label>
                      <input
                        type="text"
                        className="form-control"
                        value={editForm.issuedTo}
                        onChange={(e) => setEditForm({ ...editForm, issuedTo: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Work <span className="text-danger">*</span></label>
                      <input
                        type="text"
                        className="form-control"
                        value={editForm.work}
                        onChange={(e) => setEditForm({ ...editForm, work: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Work ID <span className="text-danger">*</span></label>
                      <input
                        type="text"
                        className="form-control"
                        value={editForm.workId}
                        onChange={(e) => setEditForm({ ...editForm, workId: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Material <span className="text-danger">*</span></label>
                      <input
                        type="text"
                        className="form-control"
                        value={editForm.material}
                        onChange={(e) => setEditForm({ ...editForm, material: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Quantity <span className="text-danger">*</span></label>
                      <input
                        type="number"
                        className="form-control"
                        value={editForm.quantity}
                        onChange={(e) => setEditForm({ ...editForm, quantity: e.target.value })}
                        min="0"
                        step="0.01"
                        required
                      />
                    </div>
                    <div className="d-flex justify-content-end">
                      <button
                        type="button"
                        className="btn btn-light me-2"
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

        <DeleteModal Name="Delete Issue" />
      </div>
    </div>
  );
};

export default IssueRegister;