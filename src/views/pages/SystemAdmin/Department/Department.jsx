import React, { useState } from 'react';
import Breadcrumbs from '../../../../components/Breadcrumbs';
import SearchBox from '../../../../components/SearchBox';
import DepartmentTable from './DepartmentTable';
import AddDepartmentModal from '../../../../components/modelpopup/AddDepartmentModal';
import { Modal, Button } from 'react-bootstrap';
import 'react-datepicker/dist/react-datepicker.css';

const Department = () => {
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
  const [filterName, setFilterName] = useState('');
  const [filterDepartmentId, setFilterDepartmentId] = useState('');

  const showFilterModal = () => {
    setIsFilterModalVisible(true);
  };

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    // Filter logic will be handled in DepartmentTable or parent state
    setIsFilterModalVisible(false);
  };

  const handleFilterCancel = () => {
    setIsFilterModalVisible(false);
  };

  const handleResetFilters = () => {
    setFilterName('');
    setFilterDepartmentId('');
    setIsFilterModalVisible(false);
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
          .form-control {
            font-size: 0.95rem;
            border-radius: 6px;
          }
          .form-label {
            font-weight: 500;
            color: #333;
            margin-bottom: 0.5rem;
          }
        `}
      </style>
      <div className="content container-fluid">
        <Breadcrumbs
          maintitle="Department"
          title="Dashboard"
          subtitle="System admin"
          modal="#add_department"
          name="Add Department"
        />
        <div className="row mb-3">
          <div className="d-flex justify-content-between">
            <SearchBox />
            <button className="filter-btn" onClick={showFilterModal}>
              <i className="fa fa-filter mr-1" /> Filter
            </button>
          </div>
        </div>
        <DepartmentTable />

        {/* Filter Modal */}
        <Modal
          show={isFilterModalVisible}
          onHide={handleFilterCancel}
          centered
          backdrop="static"
          keyboard={false}
        >
          <Modal.Header closeButton>
            <Modal.Title>Filter Departments</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <form onSubmit={handleFilterSubmit}>
              <div className="form-group">
                <label className="form-label">Department Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter department name"
                  value={filterName}
                  onChange={(e) => setFilterName(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Department ID</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter department ID"
                  value={filterDepartmentId}
                  onChange={(e) => setFilterDepartmentId(e.target.value)}
                />
              </div>
              <div className="d-flex justify-content-end">
                <Button variant="secondary" className="me-2" onClick={handleResetFilters}>
                  Reset
                </Button>
                <Button variant="light" className="me-2" onClick={handleFilterCancel}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary">
                  Apply
                </Button>
              </div>
            </form>
          </Modal.Body>
        </Modal>
      </div>
      <AddDepartmentModal />
    </div>
  );
};

export default Department;