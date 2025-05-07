import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import moment from 'moment';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import Breadcrumbs from '../../../components/Breadcrumbs';
import SearchBox from '../../../components/SearchBox';
import DeleteModal from '../../../components/modelpopup/DeleteModal';
import 'bootstrap/dist/css/bootstrap.min.css';

const MachineryMaster = () => {
  const [machineryData, setMachineryData] = useState([
    {
      id: 'MID-001',
      machineName: 'Excavator',
      inReading: 100.5,
      outReading: 105.2,
      inTime: '2025-05-03T08:00:00Z',
      outTime: '2025-05-03T17:00:00Z',
      runningStart: 500,
      runningEnd: 510,
      photo: 'https://via.placeholder.com/100',
    },
    {
      id: 'MID-002',
      machineName: 'Bulldozer',
      inReading: 200.0,
      outReading: 204.8,
      inTime: '2025-05-04T07:30:00Z',
      outTime: '2025-05-04T16:30:00Z',
      runningStart: 600,
      runningEnd: 608,
      photo: 'https://via.placeholder.com/100',
    },
  ]);
  const [filteredData, setFilteredData] = useState(null);
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [selectedMachinery, setSelectedMachinery] = useState(null);
  const [filterMachineName, setFilterMachineName] = useState('');
  const [filterInTimeRange, setFilterInTimeRange] = useState([null, null]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });
  const [editForm, setEditForm] = useState({
    id: '',
    machineName: '',
    inReading: '',
    outReading: '',
    inTime: '',
    outTime: '',
    runningStart: '',
    runningEnd: '',
    photo: '',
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
    const filtered = machineryData.filter((item) => {
      const nameMatch = filterMachineName
        ? item.machineName.toLowerCase().includes(filterMachineName.toLowerCase())
        : true;
      const timeMatch =
        filterInTimeRange[0] && filterInTimeRange[1]
          ? moment(item.inTime).isBetween(moment(filterInTimeRange[0]), moment(filterInTimeRange[1]), 'day', '[]')
          : true;
      return nameMatch && timeMatch;
    });
    setFilteredData(filtered);
    setIsFilterModalVisible(false);
  };

  const handleFilterCancel = () => {
    setIsFilterModalVisible(false);
  };

  const handleResetFilters = () => {
    setFilterMachineName('');
    setFilterInTimeRange([null, null]);
    setFilteredData(null);
    setIsFilterModalVisible(false);
  };

  const showEditModal = (record) => {
    setSelectedMachinery(record);
    setEditForm({
      id: record.id,
      machineName: record.machineName,
      inReading: record.inReading,
      outReading: record.outReading,
      inTime: record.inTime,
      outTime: record.outTime,
      runningStart: record.runningStart,
      runningEnd: record.runningEnd,
      photo: record.photo,
    });
    setIsEditModalVisible(true);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    const updatedMachineryData = machineryData.map((machinery) =>
      machinery.id === selectedMachinery.id
        ? {
            ...machinery,
            id: editForm.id,
            machineName: editForm.machineName,
            inReading: parseFloat(editForm.inReading),
            outReading: parseFloat(editForm.outReading),
            inTime: editForm.inTime,
            outTime: editForm.outTime,
            runningStart: parseFloat(editForm.runningStart),
            runningEnd: parseFloat(editForm.runningEnd),
            photo: editForm.photo,
          }
        : machinery
    );
    setMachineryData(updatedMachineryData);
    if (filteredData) {
      const updatedFilteredData = filteredData.map((machinery) =>
        machinery.id === selectedMachinery.id
          ? {
              ...machinery,
              id: editForm.id,
              machineName: editForm.machineName,
              inReading: parseFloat(editForm.inReading),
              outReading: parseFloat(editForm.outReading),
              inTime: editForm.inTime,
              outTime: editForm.outTime,
              runningStart: parseFloat(editForm.runningStart),
              runningEnd: parseFloat(editForm.runningEnd),
              photo: editForm.photo,
            }
          : machinery
      );
      setFilteredData(updatedFilteredData);
    }
    setIsEditModalVisible(false);
    setSelectedMachinery(null);
    setEditForm({
      id: '',
      machineName: '',
      inReading: '',
      outReading: '',
      inTime: '',
      outTime: '',
      runningStart: '',
      runningEnd: '',
      photo: '',
    });
  };

  const handleEditCancel = () => {
    setIsEditModalVisible(false);
    setSelectedMachinery(null);
    setEditForm({
      id: '',
      machineName: '',
      inReading: '',
      outTime: '',
      runningStart: '',
      runningEnd: '',
      photo: '',
    });
  };

  const handleDelete = (id) => {
    const updatedMachineryData = machineryData.filter((machinery) => machinery.id !== id);
    setMachineryData(updatedMachineryData);
    if (filteredData) {
      const updatedFilteredData = filteredData.filter((machinery) => machinery.id !== id);
      setFilteredData(updatedFilteredData);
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
    const data = filteredData || machineryData;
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
          maintitle="Machinery Master"
          title="Dashboard"
          subtitle="Machinery Records"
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
                        <th onClick={() => requestSort('id')}>Machine ID</th>
                        <th onClick={() => requestSort('machineName')}>Machine Name</th>
                        <th onClick={() => requestSort('inReading')}>In Reading</th>
                        <th onClick={() => requestSort('outReading')}>Out Reading</th>
                        <th onClick={() => requestSort('inTime')}>In Time</th>
                        <th onClick={() => requestSort('outTime')}>Out Time</th>
                        <th onClick={() => requestSort('runningStart')}>Running Start (km)</th>
                        <th onClick={() => requestSort('runningEnd')}>Running End (km)</th>
                        <th>Photo</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sortedData().map((item, index) => (
                        <tr key={item.id}>
                          <td>{index + 1}</td>
                          <td>{item.id}</td>
                          <td>{item.machineName}</td>
                          <td>{item.inReading}</td>
                          <td>{item.outReading}</td>
                          <td>{moment(item.inTime).format('YYYY-MM-DD HH:mm')}</td>
                          <td>{moment(item.outTime).format('YYYY-MM-DD HH:mm')}</td>
                          <td>{item.runningStart}</td>
                          <td>{item.runningEnd}</td>
                          <td>
                            <img
                              src={item.photo}
                              alt="Machine"
                              className="img-fluid rounded"
                              width="100"
                            />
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
                  Filter Machinery Records
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                ></button>
              </div>
              <div className="modal-body">
                <form onSubmit={handleFilterSubmit}>
                  <div className="form-group">
                    <label className="form-label">Machine Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter machine name"
                      value={filterMachineName}
                      onChange={(e) => setFilterMachineName(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">In Time Range</label>
                    <div className="d-flex">
                      <DatePicker
                        selected={filterInTimeRange[0]}
                        onChange={(date) => setFilterInTimeRange([date, filterInTimeRange[1]])}
                        selectsStart
                        startDate={filterInTimeRange[0]}
                        endDate={filterInTimeRange[1]}
                        className="form-control"
                        placeholderText="Start Date"
                        dateFormat="yyyy-MM-dd"
                      />
                      <DatePicker
                        selected={filterInTimeRange[1]}
                        onChange={(date) => setFilterInTimeRange([filterInTimeRange[0], date])}
                        selectsEnd
                        startDate={filterInTimeRange[0]}
                        endDate={filterInTimeRange[1]}
                        minDate={filterInTimeRange[0]}
                        className="form-control ms-2"
                        placeholderText="End Date"
                        dateFormat="yyyy-MM-dd"
                      />
                    </div>
                  </div>
                  <div className="d-flex justify-content-end">
                    <button
                      type="button"
                      className="btn btn-secondary me-2"
                      onClick={handleResetFilters}
                    >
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
                  Edit Machinery Record
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                ></button>
              </div>
              <div className="modal-body">
                {selectedMachinery && (
                  <form onSubmit={handleEditSubmit}>
                    <div className="form-group">
                      <label className="form-label">Machine ID</label>
                      <input
                        type="text"
                        className="form-control"
                        value={editForm.id}
                        onChange={(e) => setEditForm({ ...editForm, id: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Machine Name</label>
                      <input
                        type="text"
                        className="form-control"
                        value={editForm.machineName}
                        onChange={(e) => setEditForm({ ...editForm, machineName: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">In Reading</label>
                      <input
                        type="number"
                        className="form-control"
                        value={editForm.inReading}
                        onChange={(e) => setEditForm({ ...editForm, inReading: e.target.value })}
                        min="0"
                        step="0.01"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Out Reading</label>
                      <input
                        type="number"
                        className="form-control"
                        value={editForm.outReading}
                        onChange={(e) => setEditForm({ ...editForm, outReading: e.target.value })}
                        min="0"
                        step="0.01"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">In Time</label>
                      <DatePicker
                        selected={editForm.inTime ? new Date(editForm.inTime) : null}
                        onChange={(date) =>
                          setEditForm({ ...editForm, inTime: date ? date.toISOString() : '' })
                        }
                        showTimeSelect
                        timeFormat="HH:mm"
                        timeIntervals={15}
                        dateFormat="yyyy-MM-dd HH:mm"
                        className="form-control"
                        placeholderText="Select In Time"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Out Time</label>
                      <DatePicker
                        selected={editForm.outTime ? new Date(editForm.outTime) : null}
                        onChange={(date) =>
                          setEditForm({ ...editForm, outTime: date ? date.toISOString() : '' })
                        }
                        showTimeSelect
                        timeFormat="HH:mm"
                        timeIntervals={15}
                        dateFormat="yyyy-MM-dd HH:mm"
                        className="form-control"
                        placeholderText="Select Out Time"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Running Start (km)</label>
                      <input
                        type="number"
                        className="form-control"
                        value={editForm.runningStart}
                        onChange={(e) => setEditForm({ ...editForm, runningStart: e.target.value })}
                        min="0"
                        step="0.01"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Running End (km)</label>
                      <input
                        type="number"
                        className="form-control"
                        value={editForm.runningEnd}
                        onChange={(e) => setEditForm({ ...editForm, runningEnd: e.target.value })}
                        min="0"
                        step="0.01"
                        required
                      />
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

        <DeleteModal
          Name="Delete Machinery Record"
          onDelete={() => handleDelete(selectedMachinery?.id)}
        />
      </div>
    </div>
  );
};

export default MachineryMaster;