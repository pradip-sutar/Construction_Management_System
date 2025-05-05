import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Breadcrumbs from '../../../components/Breadcrumbs';
import SearchBox from '../../../components/SearchBox';
import AllEmployeeAddPopup from '../../../components/modelpopup/AllEmployeeAddPopup';
import DeleteModal from '../../../components/modelpopup/DeleteModal';

const AllEmployee = () => {
  const [employees, setEmployees] = useState([
    { id: 1, employeeid: 'EMP001', first_name: 'John', last_name: 'Doe', designation: 'Web Designer', profile_picture: '/path/to/avatar_02.jpg' },
    { id: 2, employeeid: 'EMP002', first_name: 'Richard', last_name: 'Miles', designation: 'Web Developer', profile_picture: '/path/to/avatar_09.jpg' },
    { id: 3, employeeid: 'EMP003', first_name: 'John', last_name: 'Smith', designation: 'Android Developer', profile_picture: '/path/to/avatar_10.jpg' },
  ]);
  const [filteredData, setFilteredData] = useState(null);
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [filterName, setFilterName] = useState('');
  const [filterDesignation, setFilterDesignation] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });
  const [viewMode, setViewMode] = useState('table');
  const [editForm, setEditForm] = useState({ first_name: '', last_name: '', designation: '', employeeid: '' });

  const filterModalRef = useRef(null);
  const editModalRef = useRef(null);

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
    const filtered = employees.filter((item) => {
      const nameMatch = filterName
        ? `${item.first_name} ${item.last_name}`.toLowerCase().includes(filterName.toLowerCase())
        : true;
      const designationMatch = filterDesignation
        ? item.designation.toLowerCase().includes(filterDesignation.toLowerCase())
        : true;
      return nameMatch && designationMatch;
    });
    setFilteredData(filtered);
    setIsFilterModalVisible(false);
  };

  const handleFilterCancel = () => {
    setIsFilterModalVisible(false);
  };

  const handleResetFilters = () => {
    setFilterName('');
    setFilterDesignation('');
    setFilteredData(null);
    setIsFilterModalVisible(false);
  };


  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const sortedData = () => {
    const data = filteredData || employees;
    if (!sortConfig.key) return data;
    return [...data].sort((a, b) => {
      if (sortConfig.key === 'index') {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      const aValue = sortConfig.key === 'name' ? `${a.first_name} ${a.last_name}` : a[sortConfig.key];
      const bValue = sortConfig.key === 'name' ? `${b.first_name} ${b.last_name}` : b[sortConfig.key];
      if (typeof aValue === 'string') {
        return sortConfig.direction === 'asc'
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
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
          .btn-outline-primary, .btn-outline-danger {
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
          .form-control, .form-select {
            font-size: 0.95rem;
            border-radius: 6px;
          }
          .form-label {
            font-weight: 500;
            color: #333;
            margin-bottom: 0.5rem;
          }
          .employee-card {
            border: none;
            border-radius: 10px;
            min-height: 200px;
            box-shadow: 0 0 12px 0 rgba(0, 0, 0, 0.2);
            transition: all 0.3s ease;
            cursor: pointer;
            position: relative;
            overflow: hidden;
          }
          .employee-card:hover {
            box-shadow: 0 0 20px 0 rgba(0, 0, 0, 0.3);
            transform: translateY(-5px);
          }
          .card-overlay {
            background: linear-gradient(0deg, rgb(255, 255, 255), rgba(255, 255, 255, 0.7));
            height: 100%;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            transition: all 0.5s ease;
            position: relative;
          }
          .employee-card:hover .card-overlay {
            background: linear-gradient(0deg, rgba(255, 255, 255, 0.86), rgb(11, 100, 233));
          }
          .card-body {
            transition: all 0.3s ease;
          }
          .employee-card:hover .card-body {
            transform: scale(1.05);
          }
          .action-buttons {
          
            position: absolute;
            top: 10px;
            right: 10px;
            display: none;
            transition: opacity 0.3s ease;
          }
          .employee-card:hover .action-buttons {
            display: flex;
            opacity: 1;
          }
          .view-toggle {
            background: #007bff;
            color: white;
            border: none;
            padding: 8px 16px;
            border-radius: 6px;
            font-size: 0.9rem;
            transition: background 0.3s ease;
            margin-left: 10px;
          }
          .view-toggle:hover {
            background: #0056b3;
          }
          .avatar-img {
            width: 60px;
            height: 60px;
            border-radius: 50%;
            object-fit: cover;
            margin-bottom: 10px;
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
          maintitle="Employee"
          title="Dashboard"
          subtitle="Employee"
          modal="#add_employee"
          name="Add Employee"
          Linkname="/employees"
          Linkname1="/employees-list"
        />
        <div className="row mb-3">
          <div className="col-md-12 d-flex justify-content-between align-items-center">
            <SearchBox />
            <div>
              <button className="filter-btn" data-bs-toggle="modal" data-bs-target="#filterModal">
                <i className="fa fa-filter mr-1" /> Filter
              </button>
              <button
                className="view-toggle"
                onClick={() => setViewMode(viewMode === 'card' ? 'table' : 'card')}
              >
                {viewMode === 'card' ? 'Table View' : 'Card View'}
              </button>
            </div>
          </div>
        </div>

        {viewMode === 'card' ? (
          <div className="row">
            {sortedData().map((employee) => (
              <div className="col-lg-4 col-sm-6 col-md-4 col-xl-3 d-flex" key={employee.id}>
                <div className="employee-card w-100">
                  <div className="card-overlay">
                    <div className="card-body text-center mt-4 ">
                      <img src={employee.profile_picture} alt="Avatar" className="avatar-img" />
                      <h4 className="text-dark mt-3 text-center">
                        <Link to={`/profile/${employee.employeeid}`} className="fw-bold d-inline-block">
                          {employee.first_name} {employee.last_name}
                        </Link>
                      </h4>
                      <span className="badge bg-secondary">{employee.designation}</span>
                    </div>
                    <div className="action-buttons">
                      <Link
                        to="#"
                        className="action-icon text-primary btn btn-sm btn-outline-primary"
                        data-bs-toggle="modal"
                        data-bs-target="#add_employee"
                        title="Edit Company"
                      >
                        <i className="fa fa-edit" />
                      </Link>
                      <Link
                        to="#"
                        className="action-icon text-danger btn btn-sm btn-outline-danger"
                        data-bs-toggle="modal"
                        data-bs-target="#delete"
                        title="Delete Employee"
                      >
                        <i className="fa fa-trash" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="row">
            <div className="col-md-12">
              <div className="table-responsive rounded">
                <div className="table-scroll-container">
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th onClick={() => requestSort('index')}>Sr No</th>
                        <th onClick={() => requestSort('name')}>Name</th>
                        <th onClick={() => requestSort('employeeid')}>Employee ID</th>
                        <th onClick={() => requestSort('designation')}>Designation</th>
                        <th className="action-column">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sortedData().map((employee, index) => (
                        <tr key={employee.id}>
                          <td>{index + 1}</td>
                          <td>
                            <Link to={`/profile/${employee.employeeid}`}>
                              {employee.first_name} {employee.last_name}
                            </Link>
                          </td>
                          <td>{employee.employeeid}</td>
                          <td>{employee.designation}</td>
                          <td className="action-column">
                            <div className="d-flex justify-content-center">
                              <Link
                                to="#"
                                className="action-icon text-primary btn btn-sm btn-outline-primary"
                                data-bs-toggle="modal"
                                data-bs-target="#add_employee"
                                title="Edit Company"
                              >
                                <i className="fa fa-edit" />
                              </Link>
                              <Link
                                to="#"
                                className="action-icon text-danger btn btn-sm btn-outline-danger"
                                data-bs-toggle="modal"
                                data-bs-target="#delete"
                                title="Delete Employee"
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
            </div>
          </div>
        )}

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
                  Filter Employees
                </h5>
                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <div className="modal-body">
                <form onSubmit={handleFilterSubmit}>
                  <div className="form-group">
                    <label className="form-label">Employee Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter employee name"
                      value={filterName}
                      onChange={(e) => setFilterName(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Designation</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter designation"
                      value={filterDesignation}
                      onChange={(e) => setFilterDesignation(e.target.value)}
                    />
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


        <AllEmployeeAddPopup selectedemployee={selectedEmployee} />
        <DeleteModal Name="Delete Employee" />
      </div>
    </div>
  );
};

export default AllEmployee;