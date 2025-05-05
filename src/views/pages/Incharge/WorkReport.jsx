
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import moment from 'moment';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import Breadcrumbs from '../../../components/Breadcrumbs';
import SearchBox from '../../../components/SearchBox';
import DeleteModal from '../../../components/modelpopup/DeleteModal';
import 'bootstrap/dist/css/bootstrap.min.css';

const WorkReport = () => {
  const [workData, setWorkData] = useState([
    {
      id: 'WID-001',
      date: '2025-05-03',
      work: 'Brick Work',
      workId: 'WID-001',
      materials: [
        { name: 'Bricks', unit: 'Nos', quantity: 1000 },
        { name: 'Cement', unit: 'Bags', quantity: 10 },
        { name: 'Sand', unit: 'Ton', quantity: 1.5 },
      ],
      manpower: {
        skilled: 2,
        labour: 5,
      },
      photo: 'https://via.placeholder.com/100',
      status: 'In Progress',
    },
    {
      id: 'WID-002',
      date: '2025-05-04',
      work: 'Plastering',
      workId: 'WID-002',
      materials: [
        { name: 'Cement', unit: 'Bags', quantity: 8 },
        { name: 'Sand', unit: 'Ton', quantity: 1.2 },
      ],
      manpower: {
        skilled: 3,
        labour: 4,
      },
      photo: 'https://via.placeholder.com/100',
      status: 'Completed',
    },
  ]);
  const [filteredData, setFilteredData] = useState(null);
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [selectedWork, setSelectedWork] = useState(null);
  const [filterWork, setFilterWork] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterDateRange, setFilterDateRange] = useState([null, null]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });
  const [editForm, setEditForm] = useState({
    date: '',
    work: '',
    workId: '',
    materials: [{ name: '', unit: '', quantity: '' }],
    manpower: { skilled: '', labour: '' },
    photo: '',
    status: '',
  });

  // References for Bootstrap modals
  const filterModalRef = useRef(null);
  const editModalRef = useRef(null);

  // Initialize Bootstrap modals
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

  // Control modal visibility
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

  const showFilterModal = () => {
    setIsFilterModalVisible(true);
  };

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    const filtered = workData.filter((item) => {
      const workMatch = filterWork ? item.work.toLowerCase().includes(filterWork.toLowerCase()) : true;
      const statusMatch = filterStatus ? item.status === filterStatus : true;
      const dateMatch =
        filterDateRange[0] && filterDateRange[1]
          ? moment(item.date).isBetween(moment(filterDateRange[0]), moment(filterDateRange[1]), 'day', '[]')
          : true;
      return workMatch && statusMatch && dateMatch;
    });
    setFilteredData(filtered);
    setIsFilterModalVisible(false);
  };

  const handleFilterCancel = () => {
    setIsFilterModalVisible(false);
  };

  const handleResetFilters = () => {
    setFilterWork('');
    setFilterStatus('');
    setFilterDateRange([null, null]);
    setFilteredData(null);
    setIsFilterModalVisible(false);
  };

  const showEditModal = (record) => {
    setSelectedWork(record);
    setEditForm({
      date: record.date,
      work: record.work,
      workId: record.workId,
      materials: record.materials.map((mat) => ({ ...mat })),
      manpower: { ...record.manpower },
      photo: record.photo,
      status: record.status,
    });
    setIsEditModalVisible(true);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    const updatedWorkData = workData.map((work) =>
      work.id === selectedWork.id
        ? {
            ...work,
            date: editForm.date,
            work: editForm.work,
            workId: editForm.workId,
            materials: editForm.materials.map((mat) => ({
              name: mat.name,
              unit: mat.unit,
              quantity: parseFloat(mat.quantity),
            })),
            manpower: {
              skilled: parseInt(editForm.manpower.skilled),
              labour: parseInt(editForm.manpower.labour),
            },
            photo: editForm.photo,
            status: editForm.status,
          }
        : work
    );
    setWorkData(updatedWorkData);
    if (filteredData) {
      const updatedFilteredData = filteredData.map((work) =>
        work.id === selectedWork.id
          ? {
              ...work,
              date: editForm.date,
              work: editForm.work,
              workId: editForm.workId,
              materials: editForm.materials.map((mat) => ({
                name: mat.name,
                unit: mat.unit,
                quantity: parseFloat(mat.quantity),
              })),
              manpower: {
                skilled: parseInt(editForm.manpower.skilled),
                labour: parseInt(editForm.manpower.labour),
              },
              photo: editForm.photo,
              status: editForm.status,
            }
          : work
      );
      setFilteredData(updatedFilteredData);
    }
    setIsEditModalVisible(false);
    setSelectedWork(null);
    setEditForm({
      date: '',
      work: '',
      workId: '',
      materials: [{ name: '', unit: '', quantity: '' }],
      manpower: { skilled: '', labour: '' },
      photo: '',
      status: '',
    });
  };

  const handleEditCancel = () => {
    setIsEditModalVisible(false);
    setSelectedWork(null);
    setEditForm({
      date: '',
      work: '',
      workId: '',
      materials: [{ name: '', unit: '', quantity: '' }],
      manpower: { skilled: '', labour: '' },
      photo: '',
      status: '',
    });
  };

  const handleMaterialChange = (index, field, value) => {
    const updatedMaterials = [...editForm.materials];
    updatedMaterials[index] = { ...updatedMaterials[index], [field]: value };
    setEditForm({ ...editForm, materials: updatedMaterials });
  };

  const addMaterial = () => {
    setEditForm({
      ...editForm,
      materials: [...editForm.materials, { name: '', unit: '', quantity: '' }],
    });
  };

  const removeMaterial = (index) => {
    const updatedMaterials = editForm.materials.filter((_, idx) => idx !== index);
    setEditForm({ ...editForm, materials: updatedMaterials });
  };

  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const sortedData = () => {
    const data = filteredData || workData;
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

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return 'badge bg-success';
      case 'In Progress':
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
          .material-row {
            display: flex;
            gap: 0.5rem;
            margin-bottom: 0.5rem;
            align-items: center;
          }
          .material-row input {
            flex: 1;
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
          maintitle="Daily Work Progress Report"
          title="Dashboard"
          subtitle="Work Report"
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
                        <th onClick={() => requestSort('date')}>Date</th>
                        <th onClick={() => requestSort('work')}>Work</th>
                        <th onClick={() => requestSort('workId')}>Work ID</th>
                        <th>Material Consumption</th>
                        <th>Manpower</th>
                        <th>Photo</th>
                        <th onClick={() => requestSort('status')}>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sortedData().map((item, index) => (
                        <tr key={item.id}>
                          <td>{index + 1}</td>
                          <td>{item.date}</td>
                          <td>{item.work}</td>
                          <td>{item.workId}</td>
                          <td>
                            <ul className="list-unstyled mb-0">
                              {item.materials.map((mat, idx) => (
                                <li key={idx}>
                                  {mat.name} ({mat.quantity} {mat.unit})
                                </li>
                              ))}
                            </ul>
                          </td>
                          <td>
                            <strong>Skilled:</strong> {item.manpower.skilled}
                            <br />
                            <strong>Labour:</strong> {item.manpower.labour}
                          </td>
                          <td>
                            <img
                              src={item.photo}
                              alt="Work"
                              className="img-fluid rounded"
                              width="100"
                            />
                          </td>
                          <td>
                            <span className={getStatusColor(item.status)}>{item.status}</span>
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
                  Filter Work Reports
                </h5>
                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <div className="modal-body">
                <form onSubmit={handleFilterSubmit}>
                  <div className="form-group">
                    <label className="form-label">Work Type</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter work type"
                      value={filterWork}
                      onChange={(e) => setFilterWork(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Status</label>
                    <select
                      className="form-select"
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                    >
                      <option value="">Select status</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                      <option value="Pending">Pending</option>
                    </select>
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
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title" id="editModalLabel">
                  Edit Work Report
                </h5>
                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <div className="modal-body">
                {selectedWork && (
                  <form onSubmit={handleEditSubmit}>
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
                      <label className="form-label">Work Type</label>
                      <input
                        type="text"
                        className="form-control"
                        value={editForm.work}
                        onChange={(e) => setEditForm({ ...editForm, work: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Work ID</label>
                      <input
                        type="text"
                        className="form-control"
                        value={editForm.workId}
                        onChange={(e) => setEditForm({ ...editForm, workId: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Materials</label>
                      {editForm.materials.map((material, index) => (
                        <div className="material-row" key={index}>
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Material Name"
                            value={material.name}
                            onChange={(e) => handleMaterialChange(index, 'name', e.target.value)}
                            required
                          />
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Unit"
                            value={material.unit}
                            onChange={(e) => handleMaterialChange(index, 'unit', e.target.value)}
                            required
                          />
                          <input
                            type="number"
                            className="form-control"
                            placeholder="Quantity"
                            value={material.quantity}
                            onChange={(e) => handleMaterialChange(index, 'quantity', e.target.value)}
                            min="0"
                            step="0.01"
                            required
                          />
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={() => removeMaterial(index)}
                            disabled={editForm.materials.length === 1}
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                      <button type="button" className="btn btn-primary btn-sm mt-2" onClick={addMaterial}>
                        Add Material
                      </button>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Manpower</label>
                      <div className="d-flex">
                        <input
                          type="number"
                          className="form-control me-2"
                          placeholder="Skilled"
                          value={editForm.manpower.skilled}
                          onChange={(e) =>
                            setEditForm({
                              ...editForm,
                              manpower: { ...editForm.manpower, skilled: e.target.value },
                            })
                          }
                          min="0"
                          required
                        />
                        <input
                          type="number"
                          className="form-control"
                          placeholder="Labour"
                          value={editForm.manpower.labour}
                          onChange={(e) =>
                            setEditForm({
                              ...editForm,
                              manpower: { ...editForm.manpower, labour: e.target.value },
                            })
                          }
                          min="0"
                          required
                        />
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Photo URL</label>
                      <input
                        type="text"
                        className="form-control"
                        value={editForm.photo}
                        onChange={(e) => setEditForm({ ...editForm, photo: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Status</label>
                      <select
                        className="form-select"
                        value={editForm.status}
                        onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                        required
                      >
                        <option value="">Select status</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                        <option value="Pending">Pending</option>
                      </select>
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

        <DeleteModal Name="Delete Work Report" />
      </div>
    </div>
  );
};

export default WorkReport;