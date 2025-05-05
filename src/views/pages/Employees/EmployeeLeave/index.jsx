import React, { useState } from "react";
import Breadcrumbs from "../../../../components/Breadcrumbs";
import { Link } from "react-router-dom";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Select from "react-select";
import EmployeeLeaveTable from "./EmployeeLeaveTable";
import { AdminLeaveAddModelPopup } from "../../../../components/modelpopup/AdminLeaveModelPopup";
import { Modal, Button } from 'react-bootstrap';

const EmployeeLeaves = () => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedDateTwo, setSelectedDateTwo] = useState(null);
  const [isFocused, setIsFocused] = useState(false);
  const [dateTwo, setdateTwo] = useState(false);
  const [setSelectedOption] = useState(null);
  const [focused, setFocused] = useState(false);
  const [inputValue, setInputValue] = useState("");

  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
  const [filterName, setFilterName] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('');
  const [filterFromDate, setFilterFromDate] = useState(null);
  const [filterToDate, setFilterToDate] = useState(null);

  const showFilterModal = () => {
    setIsFilterModalVisible(true);
  };

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    setInputValue(filterName);
    setSelectedOption(filterDepartment ? { value: filterDepartment, label: filterDepartment } : null);
    setSelectedDate(filterFromDate);
    setSelectedDateTwo(filterToDate);
    setIsFilterModalVisible(false);
  };

  const handleFilterCancel = () => {
    setIsFilterModalVisible(false);
  };

  const handleResetFilters = () => {
    setFilterName('');
    setFilterDepartment('');
    setFilterFromDate(null);
    setFilterToDate(null);
    setInputValue('');
    setSelectedOption(null);
    setSelectedDate(null);
    setSelectedDateTwo(null);
    setIsFilterModalVisible(false);
  };

  const handleLabelClick = () => {
    setFocused(true);
  };

  const handleInputBlur = () => {
    if (inputValue === "") {
      setFocused(false);
    }
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setInputValue(value);
    if (value !== "" && !focused) {
      setFocused(true);
    }
  };

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  const handleFocustwo = () => {
    setdateTwo(true);
  };

  const handleBlurtwo = () => {
    setdateTwo(false);
  };

  const handleDateChange = (date) => {
    setSelectedDate(date);
  };

  const handleDateChangeTwo = (date) => {
    setSelectedDateTwo(date);
  };

  const customStyles = {
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isFocused ? "#ff9b44" : "#fff",
      color: state.isFocused ? "#fff" : "#000",
      "&:hover": {
        backgroundColor: "#ff9b44",
      },
    }),
  };

  const options = [
    { value: 1, label: "Select Department" },
    { value: 2, label: "Designing" },
    { value: 3, label: "Development" },
    { value: 4, label: "Finance" },
    { value: 5, label: "Hr & Finance" },
  ];

  return (
    <div className="page-wrapper">
      <div className="content container-fluid">
        <Breadcrumbs
          maintitle="Leave"
          title="Dashboard"
          subtitle="Employee"
          modal="#add_leave"
          name="Add Leave"
        />

        <div className="row mb-3">
          <div className="d-flex justify-content-end">
            <button className="filter-btn" onClick={showFilterModal}>
              <i className="fa fa-filter mr-1" /> Filter
            </button>
          </div>
        </div>

        <EmployeeLeaveTable />
        <AdminLeaveAddModelPopup />

        {/* Filter Modal */}
        <Modal
          show={isFilterModalVisible}
          onHide={handleFilterCancel}
          centered
          backdrop="static"
          keyboard={false}
        >
          <Modal.Header closeButton>
            <Modal.Title>Filter Leaves</Modal.Title>
          </Modal.Header>
          <Modal.Body>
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
                <label className="form-label">Department</label>
                <Select
                  placeholder="Select Department"
                  onChange={(option) => setFilterDepartment(option ? option.label : '')}
                  options={options}
                  className="select floating"
                  styles={customStyles}
                />
              </div>
              <div className="form-group">
                <label className="form-label">From</label>
                <DatePicker
                  className="form-control floating datetimepicker"
                  selected={filterFromDate}
                  onChange={(date) => setFilterFromDate(date)}
                  dateFormat="dd-MM-yyyy"
                />
              </div>
              <div className="form-group">
                <label className="form-label">To</label>
                <DatePicker
                  className="form-control floating datetimepicker"
                  selected={filterToDate}
                  onChange={(date) => setFilterToDate(date)}
                  dateFormat="dd-MM-yyyy"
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

      <style>
        {`
          .content.container-fluid {
            max-width: 1300px;
            margin: 0 auto;
            padding: 0 15px;
          }
          .filter-row {
            display: flex;
            flex-wrap: wrap;
            gap: 15px;
            margin-bottom: 20px;
          }
          .input-block.form-focus {
            position: relative;
            margin-bottom: 1.5rem;
          }
          .form-control.floating {
            font-size: 0.95rem;
            border-radius: 6px;
            padding: 10px 15px;
            border: 1px solid #ced4da;
            transition: border-color 0.3s ease;
          }
          .form-control.floating:focus {
            border-color: #007bff;
            box-shadow: 0 0 5px rgba(0,123,255,0.3);
            outline: none;
          }
          .focus-label {
            position: absolute;
            top: -8px;
            left: 12px;
            font-size: 0.85rem;
            color: #333;
            background: #fff;
            padding: 0 5px;
            font-weight: 500;
            transition: all 0.2s ease;
          }
          .input-block.form-focus.focused .focus-label {
            color: #007bff;
          }
          .select-floating {
            font-size: 0.95rem;
          }
          .cal-icon {
            position: relative;
          }
          .cal-icon .form-control {
            padding-right: 35px;
          }
          .cal-icon:after {
            content: "\\f073";
            font-family: "FontAwesome";
            position: absolute;
            right: 15px;
            top: 50%;
            transform: translateY(-50%);
            color: #666;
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
          .react-datepicker-wrapper {
            width: 100%;
          }
          .react-select__control {
            border-radius: 6px;
            border: 1px solid #ced4da;
            font-size: 0.95rem;
            transition: border-color 0.3s ease;
          }
          .react-select__control--is-focused {
            border-color: #007bff !important;
            box-shadow: 0 0 5px rgba(0,123,255,0.3);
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
          @media (max-width: 768px) {
            .filter-row .col-12 {
              flex: 0 0 100%;
              max-width: 100%;
            }
          }
        `}
      </style>
    </div>
  );
};

export default EmployeeLeaves;