
import React, { useState, useEffect, useRef } from 'react';
import Breadcrumbs from '../../../components/Breadcrumbs';
import SearchBox from '../../../components/SearchBox';
import 'bootstrap/dist/css/bootstrap.min.css';

const Inventory = () => {
  const [data, setData] = useState([
    {
      key: '1',
      storeId: 'ST-001',
      material: 'Cement',
      quantity: 100,
      condition: 'Good',
    },
    {
      key: '2',
      storeId: 'ST-002',
      material: 'Steel Rod',
      quantity: 50,
      condition: 'Excellent',
    },
    {
      key: '3',
      storeId: 'ST-003',
      material: 'Bricks',
      quantity: 1000,
      condition: 'Average',
    },
  ]);
  const [filteredData, setFilteredData] = useState(null);
  const [isIssueModalOpen, setIsIssueModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    issuedBy: '',
    issuedTo: '',
    work: '',
    workId: '',
    issuedQuantity: '',
    remarks: '',
  });
  const [formErrors, setFormErrors] = useState({});
  const [filterMaterial, setFilterMaterial] = useState('');
  const [filterCondition, setFilterCondition] = useState('');
  const [filterQuantityRange, setFilterQuantityRange] = useState([null, null]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

  // References for Bootstrap modals
  const issueModalRef = useRef(null);
  const filterModalRef = useRef(null);

  // Initialize Bootstrap modals
  useEffect(() => {
    let mounted = true;

    import('bootstrap/dist/js/bootstrap.bundle.min.js')
      .then((bootstrap) => {
        if (mounted) {
          const issueModalElement = document.getElementById('issueModal');
          const filterModalElement = document.getElementById('filterModal');

          if (issueModalElement && !issueModalRef.current) {
            issueModalRef.current = new bootstrap.Modal(issueModalElement, {
              backdrop: 'static',
              keyboard: false,
            });
          }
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
      if (issueModalRef.current) {
        issueModalRef.current.dispose();
        issueModalRef.current = null;
      }
      if (filterModalRef.current) {
        filterModalRef.current.dispose();
        filterModalRef.current = null;
      }
    };
  }, []);

  // Control modal visibility
  useEffect(() => {
    if (issueModalRef.current) {
      if (isIssueModalOpen) {
        issueModalRef.current.show();
      } else {
        issueModalRef.current.hide();
      }
    } else {
      console.warn('issueModalRef is not initialized');
    }

    if (filterModalRef.current) {
      if (filterMaterial || filterCondition || filterQuantityRange[0]) {
        filterModalRef.current.show();
      } else {
        filterModalRef.current.hide();
      }
    } else {
      console.warn('filterModalRef is not initialized');
    }
  }, [isIssueModalOpen, filterMaterial, filterCondition, filterQuantityRange]);

  const handleIssueClick = (record) => {
    console.log('Opening issue modal for:', record); // Debug log
    setSelectedItem(record);
    setFormData({
      date: '',
      time: '',
      issuedBy: '',
      issuedTo: '',
      work: '',
      workId: '',
      issuedQuantity: '',
      remarks: '',
    });
    setFormErrors({});
    setIsIssueModalOpen(true);
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.date) errors.date = 'Please select a date';
    if (!formData.time) errors.time = 'Please enter time';
    if (!formData.issuedBy) errors.issuedBy = 'Please enter who issued it';
    if (!formData.issuedTo) errors.issuedTo = 'Please enter recipient';
    if (!formData.work) errors.work = 'Please enter work name';
    if (!formData.workId) errors.workId = 'Please enter work ID';
    if (!formData.issuedQuantity || formData.issuedQuantity <= 0) {
      errors.issuedQuantity = 'Please enter a valid quantity greater than 0';
    } else if (formData.issuedQuantity > selectedItem?.quantity) {
      errors.issuedQuantity = `Quantity cannot exceed available (${selectedItem?.quantity})`;
    }
    if (!formData.remarks) errors.remarks = 'Please enter remarks';
    return errors;
  };

  const handleIssueSubmit = (e) => {
    e.preventDefault();
    console.log('Submitting issue form:', formData); // Debug log
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    // Update inventory quantity
    const updatedData = data.map((item) =>
      item.key === selectedItem.key
        ? { ...item, quantity: item.quantity - parseFloat(formData.issuedQuantity) }
        : item
    );
    setData(updatedData);
    if (filteredData) {
      const updatedFilteredData = filteredData.map((item) =>
        item.key === selectedItem.key
          ? { ...item, quantity: item.quantity - parseFloat(formData.issuedQuantity) }
          : item
      );
      setFilteredData(updatedFilteredData);
    }

    alert('Item issued successfully!'); // Replace with Bootstrap toast if needed
    setIsIssueModalOpen(false);
    setSelectedItem(null);
    setFormData({
      date: '',
      time: '',
      issuedBy: '',
      issuedTo: '',
      work: '',
      workId: '',
      issuedQuantity: '',
      remarks: '',
    });
    setFormErrors({});
  };

  const handleIssueCancel = () => {
    setIsIssueModalOpen(false);
    setSelectedItem(null);
    setFormData({
      date: '',
      time: '',
      issuedBy: '',
      issuedTo: '',
      work: '',
      workId: '',
      issuedQuantity: '',
      remarks: '',
    });
    setFormErrors({});
  };

  const handleFormChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
    if (formErrors[field]) {
      setFormErrors({ ...formErrors, [field]: null });
    }
  };

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    console.log('Applying filters:', { filterMaterial, filterCondition, filterQuantityRange }); // Debug log
    const filtered = data.filter((item) => {
      const materialMatch = filterMaterial
        ? item.material.toLowerCase().includes(filterMaterial.toLowerCase())
        : true;
      const conditionMatch = filterCondition ? item.condition === filterCondition : true;
      const quantityMatch =
        filterQuantityRange[0] !== null && filterQuantityRange[1] !== null
          ? item.quantity >= filterQuantityRange[0] && item.quantity <= filterQuantityRange[1]
          : true;
      return materialMatch && conditionMatch && quantityMatch;
    });
    setFilteredData(filtered);
    setFilterMaterial('');
    setFilterCondition('');
    setFilterQuantityRange([null, null]);
    if (filterModalRef.current) {
      filterModalRef.current.hide();
    }
  };

  const handleFilterCancel = () => {
    setFilterMaterial('');
    setFilterCondition('');
    setFilterQuantityRange([null, null]);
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
          .form-row {
            display: flex;
            gap: 1rem;
            margin-bottom: 1rem;
          }
          .form-row .form-group {
            flex: 1;
          }
          .error-text {
            color: #dc3545;
            font-size: 0.85rem;
            margin-top: 0.25rem;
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
          maintitle="Inventory"
          title="Dashboard"
          subtitle="Inventory"
          modal="#add_item"
          name="Add Inventory Item"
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
                        <th onClick={() => requestSort('storeId')}>Store ID</th>
                        <th onClick={() => requestSort('material')}>Material</th>
                        <th onClick={() => requestSort('quantity')}>Quantity</th>
                        <th onClick={() => requestSort('condition')}>Condition</th>
                        <th>Issue</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sortedData().map((record, index) => (
                        <tr key={record.key}>
                          <td>{index + 1}</td>
                          <td>{record.storeId}</td>
                          <td>{record.material}</td>
                          <td>{record.quantity}</td>
                          <td>{record.condition}</td>
                          <td>
                            <button
                              className="btn btn-primary btn-sm"
                              onClick={() => handleIssueClick(record)}
                            >
                              Issue
                            </button>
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

        {/* Issue Modal */}
        <div
          className="modal fade"
          id="issueModal"
          tabIndex="-1"
          aria-labelledby="issueModalLabel"
          aria-hidden="true"
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title" id="issueModalLabel">
                  Issue Inventory Item
                </h5>
                <button type="button" className="btn-close" onClick={handleIssueCancel} aria-label="Close"></button>
              </div>
              <div className="modal-body">
                <form onSubmit={handleIssueSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Date <span className="text-danger">*</span></label>
                      <input
                        type="date"
                        className="form-control"
                        value={formData.date}
                        onChange={(e) => handleFormChange('date', e.target.value)}
                      />
                      {formErrors.date && <div className="error-text">{formErrors.date}</div>}
                    </div>
                    <div className="form-group">
                      <label className="form-label">Time <span className="text-danger">*</span></label>
                      <input
                        type="time"
                        className="form-control"
                        value={formData.time}
                        onChange={(e) => handleFormChange('time', e.target.value)}
                      />
                      {formErrors.time && <div className="error-text">{formErrors.time}</div>}
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Issued By <span className="text-danger">*</span></label>
                      <input
                        type="text"
                        className="form-control"
                        value={formData.issuedBy}
                        onChange={(e) => handleFormChange('issuedBy', e.target.value)}
                      />
                      {formErrors.issuedBy && <div className="error-text">{formErrors.issuedBy}</div>}
                    </div>
                    <div className="form-group">
                      <label className="form-label">Issued To <span className="text-danger">*</span></label>
                      <input
                        type="text"
                        className="form-control"
                        value={formData.issuedTo}
                        onChange={(e) => handleFormChange('issuedTo', e.target.value)}
                      />
                      {formErrors.issuedTo && <div className="error-text">{formErrors.issuedTo}</div>}
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Work <span className="text-danger">*</span></label>
                      <input
                        type="text"
                        className="form-control"
                        value={formData.work}
                        onChange={(e) => handleFormChange('work', e.target.value)}
                      />
                      {formErrors.work && <div className="error-text">{formErrors.work}</div>}
                    </div>
                    <div className="form-group">
                      <label className="form-label">Work ID <span className="text-danger">*</span></label>
                      <input
                        type="text"
                        className="form-control"
                        value={formData.workId}
                        onChange={(e) => handleFormChange('workId', e.target.value)}
                      />
                      {formErrors.workId && <div className="error-text">{formErrors.workId}</div>}
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Material</label>
                      <input
                        type="text"
                        className="form-control"
                        value={selectedItem?.material || ''}
                        disabled
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Issued Quantity <span className="text-danger">*</span></label>
                      <input
                        type="number"
                        className="form-control"
                        value={formData.issuedQuantity}
                        onChange={(e) => handleFormChange('issuedQuantity', e.target.value)}
                        min="0"
                        step="0.01"
                      />
                      {formErrors.issuedQuantity && (
                        <div className="error-text">{formErrors.issuedQuantity}</div>
                      )}
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Remarks <span className="text-danger">*</span></label>
                    <textarea
                      className="form-control"
                      rows="3"
                      value={formData.remarks}
                      onChange={(e) => handleFormChange('remarks', e.target.value)}
                    ></textarea>
                    {formErrors.remarks && <div className="error-text">{formErrors.remarks}</div>}
                  </div>
                  <div className="d-flex justify-content-end">
                    <button
                      type="button"
                      className="btn btn-light me-2"
                      onClick={handleIssueCancel}
                    >
                      Cancel
                    </button>
                    <button type="submit" className="btn btn-primary">
                      Submit
                    </button>
                  </div>
                </form>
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
                  Filter Inventory
                </h5>
                <button type="button" className="btn-close" onClick={handleFilterCancel} aria-label="Close"></button>
              </div>
              <div className="modal-body">
                <form onSubmit={handleFilterSubmit}>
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
                    <label className="form-label">Condition</label>
                    <select
                      className="form-select"
                      value={filterCondition}
                      onChange={(e) => setFilterCondition(e.target.value)}
                    >
                      <option value="">Select condition</option>
                      <option value="Good">Good</option>
                      <option value="Excellent">Excellent</option>
                      <option value="Average">Average</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Quantity Range</label>
                    <div className="d-flex">
                      <input
                        type="number"
                        className="form-control"
                        placeholder="Min"
                        value={filterQuantityRange[0] || ''}
                        onChange={(e) =>
                          setFilterQuantityRange([parseFloat(e.target.value) || null, filterQuantityRange[1]])
                        }
                        min="0"
                      />
                      <input
                        type="number"
                        className="form-control ms-2"
                        placeholder="Max"
                        value={filterQuantityRange[1] || ''}
                        onChange={(e) =>
                          setFilterQuantityRange([filterQuantityRange[0], parseFloat(e.target.value) || null])
                        }
                        min="0"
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

export default Inventory;