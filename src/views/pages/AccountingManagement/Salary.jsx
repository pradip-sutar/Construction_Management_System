import React, { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumbs from "../../../components/Breadcrumbs";
import SearchBox from "../../../components/SearchBox";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Button, Modal } from "react-bootstrap";
import moment from "moment";

const SalaryTable = () => {
  const [employee, setEmployee] = useState([
    {
      id: 1,
      name: "John Doe",
      employeeCode: "EMP001",
      designation: "Manager",
      department: "Sales",
      presentDays: 26,
      sl: 1,
      cl: 1,
      el: 0,
      totalDays: 27,
      otHours: 10,
      otAmount: 500,
      telephone: 300,
      petrol: 200,
      medicalBills: 100,
      conveyance: 150,
      overTime: 400,
      otherReimbursement: 50,
      advance: 100,
      loan: 200,
      canteenFee: 300,
      incomeTax: 100,
      otherDeduction: 500,
      esi: 250,
      profTax: 200,
      pfEmployer: 1800,
      pfEmployee: 1800,
      tds: 1500,
      totalDeduction: 4750,
      totalGrossSalary: 50000,
      basic: 20000,
      hra: 10000,
      conveyanceAllowance: 5000,
      specialAllowance: 3000,
      medicalAllowance: 2000,
      lta: 1500,
      otherAllowance: 2500,
      netSalary: 45250,
      paymentMethod: "Bank",
      paymentDate: "2015-03-12",
      status: "pending",
    },
    {
      id: 2,
      name: "Jane Smith",
      employeeCode: "EMP002",
      designation: "Manager",
      department: "Sales",
      presentDays: 26,
      sl: 1,
      cl: 1,
      el: 0,
      totalDays: 27,
      otHours: 10,
      otAmount: 500,
      telephone: 300,
      petrol: 200,
      medicalBills: 100,
      conveyance: 150,
      overTime: 400,
      otherReimbursement: 50,
      advance: 100,
      loan: 200,
      canteenFee: 300,
      incomeTax: 100,
      otherDeduction: 500,
      esi: 250,
      profTax: 200,
      pfEmployer: 1800,
      pfEmployee: 1800,
      tds: 1500,
      totalDeduction: 4750,
      totalGrossSalary: 50000,
      basic: 20000,
      hra: 10000,
      conveyanceAllowance: 5000,
      specialAllowance: 3000,
      medicalAllowance: 2000,
      lta: 1500,
      otherAllowance: 2500,
      netSalary: 38500,
      paymentMethod: "Bank",
      paymentDate: "2015-03-12",
      status: "pending",
    },
    {
      id: 3,
      name: "Alice Johnson",
      employeeCode: "EMP003",
      designation: "Manager",
      department: "Sales",
      presentDays: 26,
      sl: 1,
      cl: 1,
      el: 0,
      totalDays: 27,
      otHours: 10,
      otAmount: 500,
      telephone: 300,
      petrol: 200,
      medicalBills: 100,
      conveyance: 150,
      overTime: 400,
      otherReimbursement: 50,
      advance: 100,
      loan: 200,
      canteenFee: 300,
      incomeTax: 100,
      otherDeduction: 500,
      esi: 250,
      profTax: 200,
      pfEmployer: 1800,
      pfEmployee: 1800,
      tds: 1500,
      totalDeduction: 4750,
      totalGrossSalary: 50000,
      basic: 20000,
      hra: 10000,
      conveyanceAllowance: 5000,
      specialAllowance: 3000,
      medicalAllowance: 2000,
      lta: 1500,
      otherAllowance: 2500,
      netSalary: 42700,
      paymentMethod: "Bank",
      paymentDate: "2015-03-12",
      status: "pending",
    },
  ]);
  const [showModal, setShowModal] = useState(false);
  const [paymentDetails, setPaymentDetails] = useState({
    name: "",
    totalAmount: "",
    paymentMethod: "Bank",
    paymentAmount: "",
    paymentDate: "",
  });
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [selectedEmployees, setSelectedEmployees] = useState([]);
  const [showPayAllModal, setShowPayAllModal] = useState(false);
  const [payAllDetails, setPayAllDetails] = useState({
    totalEmployees: 0,
    totalSalary: 0,
    amountGiven: 0,
    paymentMethod: "Bank",
  });
  const [filteredData, setFilteredData] = useState(null);
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
  const [filterName, setFilterName] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterDateRange, setFilterDateRange] = useState([null, null]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

  const months = [
    { value: 1, label: "January" },
    { value: 2, label: "February" },
    { value: 3, label: "March" },
    { value: 4, label: "April" },
    { value: 5, label: "May" },
    { value: 6, label: "June" },
    { value: 7, label: "July" },
    { value: 8, label: "August" },
    { value: 9, label: "September" },
    { value: 10, label: "October" },
    { value: 11, label: "November" },
    { value: 12, label: "December" },
  ];
  const years = Array.from({ length: 10 }, (_, i) => new Date().getFullYear() - i);

  const showPaymentModal = (record) => {
    setPaymentDetails({
      name: record.name,
      totalAmount: record.netSalary,
      paymentMethod: "Bank",
      paymentAmount: record.netSalary,
      paymentDate: "",
    });
    setShowModal(true);
  };

  const handlePaymentChange = (e) => {
    setPaymentDetails({ ...paymentDetails, [e.target.name]: e.target.value });
  };

  const handleMakePayment = () => {
    console.log("Payment submitted:", paymentDetails);
    setEmployee(
      employee.map((emp) =>
        emp.name === paymentDetails.name
          ? { ...emp, status: "Paid", paymentMethod: paymentDetails.paymentMethod, paymentDate: paymentDetails.paymentDate }
          : emp
      )
    );
    setShowModal(false);
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedEmployees(employee);
    } else {
      setSelectedEmployees([]);
    }
  };

  const showFilterModal = () => {
    setIsFilterModalVisible(true);
  };

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    const filtered = employee.filter((item) => {
      const nameMatch = filterName
        ? item.name.toLowerCase().includes(filterName.toLowerCase())
        : true;
      const statusMatch = filterStatus ? item.status === filterStatus : true;
      const dateMatch = filterDateRange[0] && filterDateRange[1]
        ? moment(item.paymentDate).isBetween(
            moment(filterDateRange[0]),
            moment(filterDateRange[1]),
            "day",
            "[]"
          )
        : true;
      return nameMatch && statusMatch && dateMatch;
    });
    setFilteredData(filtered);
    setIsFilterModalVisible(false);
  };

  const handleFilterCancel = () => {
    setIsFilterModalVisible(false);
  };

  const handleResetFilters = () => {
    setFilterName("");
    setFilterStatus("");
    setFilterDateRange([null, null]);
    setFilteredData(null);
    setIsFilterModalVisible(false);
  };

  const requestSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const sortedData = () => {
    const sorted = filteredData || employee;
    if (!sortConfig.key) return sorted;
    return [...sorted].sort((a, b) => {
      if (sortConfig.key === "index") {
        return sortConfig.direction === "asc" ? 1 : -1;
      }
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];
      if (typeof aValue === "string") {
        return sortConfig.direction === "asc"
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }
      return sortConfig.direction === "asc" ? aValue - bValue : bValue - aValue;
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Paid":
        return "badge bg-success";
      case "Pending":
        return "badge bg-warning";
      case "Failed":
        return "badge bg-danger";
      default:
        return "badge bg-secondary";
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
          .btn-outline-success {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 32px;
            height: 32px;
            padding: 0;
            margin: 0 4px;
          }
          .filter-btn, .pay-all-btn {
            background: #28a745;
            border: none;
            color: white;
            padding: 8px 16px;
            border-radius: 6px;
            font-size: 0.9rem;
            transition: background 0.3s ease;
          }
          .filter-btn:hover, .pay-all-btn:hover {
            background: #218838;
          }
          .badge {
            padding: 6px 12px;
            border-radius: 12px;
            font-size: 0.85rem;
            font-weight: 500;
            cursor: pointer;
            display: inline-block;
            min-width: 80px;
            text-align: center;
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
          .dropdown-menu {
            min-width: 120px;
            border-radius: 6px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          }
          .dropdown-item {
            font-size: 0.9rem;
            padding: 8px 16px;
            display: flex;
            align-items: center;
          }
          .dropdown-item i {
            margin-right: 8px;
          }
          .dropdown-item:hover {
            background-color: #e6f3ff;
          }
          .status-dropdown-toggle::after {
            margin-left: 8px;
            vertical-align: middle;
          }
          .month-year-select {
            max-width: 150px;
          }
        `}
      </style>
      <div className="content container-fluid">
        <Breadcrumbs
          maintitle="Salary Management"
          title="Dashboard"
          subtitle="Salaries"
        />

        <div className="row mb-3">
          <div className="d-flex justify-content-between align-items-center">
            <div className="d-flex gap-3">
              <SearchBox />
              <div>
                <label className="form-label me-2">Select Month:</label>
                <select
                  className="form-select month-year-select"
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(Number(e.target.value))}
                >
                  {months.map((month) => (
                    <option key={month.value} value={month.value}>
                      {month.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="form-label me-2">Select Year:</label>
                <select
                  className="form-select month-year-select"
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(Number(e.target.value))}
                >
                  {years.map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <button
                className="filter-btn me-2"
                onClick={showFilterModal}
              >
                <i className="fa fa-filter mr-1" /> Filter
              </button>
              <button
                className="pay-all-btn"
                onClick={() => {
                  const totalEmployees = selectedEmployees.length;
                  const totalSalary = selectedEmployees.reduce(
                    (sum, emp) => sum + Number(emp.netSalary),
                    0
                  );
                  setPayAllDetails({
                    totalEmployees,
                    totalSalary,
                    amountGiven: totalSalary,
                    paymentMethod: "Bank",
                  });
                  setShowPayAllModal(true);
                }}
              >
                Pay All
              </button>
            </div>
          </div>
        </div>

        {selectedEmployees.length > 0 && (
          <div className="alert alert-info mb-3">
            <strong>Total Net Salary of Selected Employees:</strong> ₹
            {selectedEmployees.reduce((sum, emp) => sum + Number(emp.netSalary), 0)}
          </div>
        )}

        <div className="row">
          <div className="col-md-12">
            <div className="table-responsive rounded">
              <div className="container-fluid">
                <div className="table-scroll-container">
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th rowSpan="2">
                          <input
                            type="checkbox"
                            onChange={handleSelectAll}
                            checked={selectedEmployees.length === employee.length}
                          />
                        </th>
                        <th rowSpan="2" onClick={() => requestSort("name")}>Name</th>
                        <th rowSpan="2" onClick={() => requestSort("employeeCode")}>Employee Code</th>
                        <th rowSpan="2" onClick={() => requestSort("designation")}>Designation</th>
                        <th rowSpan="2" onClick={() => requestSort("department")}>Department</th>
                        <th rowSpan="2" onClick={() => requestSort("presentDays")}>Present Days</th>
                        <th colSpan="3">Leave</th>
                        <th rowSpan="2" onClick={() => requestSort("totalDays")}>Total Days</th>
                        <th rowSpan="2" onClick={() => requestSort("otHours")}>OT Hours</th>
                        <th rowSpan="2" onClick={() => requestSort("otAmount")}>OT Amount</th>
                        <th colSpan="6">Reimbursement</th>
                        <th colSpan="5">Other Deduction</th>
                        <th rowSpan="2" onClick={() => requestSort("totalGrossSalary")}>Gross Salary</th>
                        <th rowSpan="2" onClick={() => requestSort("basic")}>Basic</th>
                        <th rowSpan="2" onClick={() => requestSort("hra")}>HRA</th>
                        <th rowSpan="2" onClick={() => requestSort("conveyanceAllowance")}>Conveyance</th>
                        <th rowSpan="2" onClick={() => requestSort("specialAllowance")}>Special</th>
                        <th rowSpan="2" onClick={() => requestSort("medicalAllowance")}>Medical</th>
                        <th rowSpan="2" onClick={() => requestSort("lta")}>LTA</th>
                        <th rowSpan="2" onClick={() => requestSort("otherAllowance")}>Other</th>
                        <th colSpan="6">Fixed Deduction</th>
                        <th rowSpan="2" onClick={() => requestSort("netSalary")}>Net Salary</th>
                        <th rowSpan="2">Pay</th>
                        <th rowSpan="2" onClick={() => requestSort("paymentMethod")}>Payment Method</th>
                        <th rowSpan="2" onClick={() => requestSort("paymentDate")}>Payment Date</th>
                        <th rowSpan="2" onClick={() => requestSort("status")}>Status</th>
                      </tr>
                      <tr>
                        <th onClick={() => requestSort("sl")}>SL</th>
                        <th onClick={() => requestSort("cl")}>CL</th>
                        <th onClick={() => requestSort("el")}>EL</th>
                        <th onClick={() => requestSort("telephone")}>Telephone</th>
                        <th onClick={() => requestSort("petrol")}>Petrol</th>
                        <th onClick={() => requestSort("medicalBills")}>Medical</th>
                        <th onClick={() => requestSort("conveyance")}>Conveyance</th>
                        <th onClick={() => requestSort("overTime")}>Over Time</th>
                        <th onClick={() => requestSort("otherReimbursement")}>Other</th>
                        <th onClick={() => requestSort("advance")}>Advance</th>
                        <th onClick={() => requestSort("loan")}>Loan</th>
                        <th onClick={() => requestSort("canteenFee")}>Canteen</th>
                        <th onClick={() => requestSort("incomeTax")}>Income Tax</th>
                        <th onClick={() => requestSort("otherDeduction")}>Other</th>
                        <th onClick={() => requestSort("esi")}>ESI</th>
                        <th onClick={() => requestSort("profTax")}>Prof. Tax</th>
                        <th onClick={() => requestSort("pfEmployer")}>PF (Employer)</th>
                        <th onClick={() => requestSort("pfEmployee")}>PF (Employee)</th>
                        <th onClick={() => requestSort("tds")}>TDS</th>
                        <th onClick={() => requestSort("totalDeduction")}>Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sortedData().map((emp, index) => (
                        <tr key={emp.id}>
                          <td>
                            <input
                              type="checkbox"
                              checked={selectedEmployees.some((e) => e.id === emp.id)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setSelectedEmployees((prev) => [...prev, emp]);
                                } else {
                                  setSelectedEmployees((prev) =>
                                    prev.filter((e) => e.id !== emp.id)
                                  );
                                }
                              }}
                            />
                          </td>
                          <td>{emp.name}</td>
                          <td>{emp.employeeCode}</td>
                          <td>{emp.designation}</td>
                          <td>{emp.department}</td>
                          <td>{emp.presentDays}</td>
                          <td>{emp.sl}</td>
                          <td>{emp.cl}</td>
                          <td>{emp.el}</td>
                          <td>{emp.totalDays}</td>
                          <td>{emp.otHours}</td>
                          <td>{emp.otAmount}</td>
                          <td>{emp.telephone}</td>
                          <td>{emp.petrol}</td>
                          <td>{emp.medicalBills}</td>
                          <td>{emp.conveyance}</td>
                          <td>{emp.overTime}</td>
                          <td>{emp.otherReimbursement}</td>
                          <td>{emp.advance}</td>
                          <td>{emp.loan}</td>
                          <td>{emp.canteenFee}</td>
                          <td>{emp.incomeTax}</td>
                          <td>{emp.otherDeduction}</td>
                          <td>{emp.totalGrossSalary}</td>
                          <td>{emp.basic}</td>
                          <td>{emp.hra}</td>
                          <td>{emp.conveyanceAllowance}</td>
                          <td>{emp.specialAllowance}</td>
                          <td>{emp.medicalAllowance}</td>
                          <td>{emp.lta}</td>
                          <td>{emp.otherAllowance}</td>
                          <td>{emp.esi}</td>
                          <td>{emp.profTax}</td>
                          <td>{emp.pfEmployer}</td>
                          <td>{emp.pfEmployee}</td>
                          <td>{emp.tds}</td>
                          <td>{emp.totalDeduction}</td>
                          <td>{emp.netSalary}</td>
                          <td>
                            <Link
                              to="#"
                              className="action-icon text-success btn btn-sm btn-outline-success"
                              onClick={() => showPaymentModal(emp)}
                              title="Make Payment"
                            >
                              <i className="fa fa-money-bill-wave" />
                            </Link>
                          </td>
                          <td>{emp.paymentMethod}</td>
                          <td>{emp.paymentDate}</td>
                          <td>
                            <div className="dropdown action-label">
                              <span
                                className={`status-dropdown-toggle ${getStatusColor(emp.status)}`}
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                                role="button"
                              >
                                {emp.status || "Select Status"}
                              </span>
                              <div className="dropdown-menu">
                                <Link
                                  className="dropdown-item"
                                  to="#"
                                  onClick={() =>
                                    setEmployee(
                                      employee.map((item) =>
                                        item.id === emp.id
                                          ? { ...item, status: "Paid" }
                                          : item
                                      )
                                    )
                                  }
                                >
                                  <i className="far fa-dot-circle text-success" /> Paid
                                </Link>
                                <Link
                                  className="dropdown-item"
                                  to="#"
                                  onClick={() =>
                                    setEmployee(
                                      employee.map((item) =>
                                        item.id === emp.id
                                          ? { ...item, status: "Pending" }
                                          : item
                                      )
                                    )
                                  }
                                >
                                  <i className="far fa-dot-circle text-warning" /> Pending
                                </Link>
                                <Link
                                  className="dropdown-item"
                                  to="#"
                                  onClick={() =>
                                    setEmployee(
                                      employee.map((item) =>
                                        item.id === emp.id
                                          ? { ...item, status: "Failed" }
                                          : item
                                      )
                                    )
                                  }
                                >
                                  <i className="far fa-dot-circle text-danger" /> Failed
                                </Link>
                              </div>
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
        <Modal
          show={isFilterModalVisible}
          onHide={handleFilterCancel}
          centered
          backdrop="static"
          keyboard={false}
        >
          <Modal.Header closeButton>
            <Modal.Title>Filter Salaries</Modal.Title>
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
                <label className="form-label">Status</label>
                <select
                  className="form-select"
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                >
                  <option value="">Select status</option>
                  <option value="Paid">Paid</option>
                  <option value="Pending">Pending</option>
                  <option value="Failed">Failed</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Payment Date Range</label>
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

        {/* Individual Payment Modal */}
        <Modal
          show={showModal}
          onHide={() => setShowModal(false)}
          centered
          backdrop="static"
          keyboard={false}
        >
          <Modal.Header closeButton>
            <Modal.Title>Make Payment</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className="form-group">
              <label className="form-label">Employee Name</label>
              <input
                type="text"
                className="form-control"
                value={paymentDetails.name}
                readOnly
              />
            </div>
            <div className="form-group">
              <label className="form-label">Total Amount</label>
              <input
                type="text"
                className="form-control"
                value={paymentDetails.totalAmount}
                readOnly
              />
            </div>
            <div className="form-group">
              <label className="form-label">Payment Method</label>
              <select
                name="paymentMethod"
                className="form-select"
                value={paymentDetails.paymentMethod}
                onChange={handlePaymentChange}
              >
                <option value="Bank">Bank</option>
                <option value="Cash">Cash</option>
                <option value="UPI">UPI</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Payment Amount</label>
              <input
                type="number"
                name="paymentAmount"
                className="form-control"
                value={paymentDetails.paymentAmount}
                onChange={handlePaymentChange}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Date</label>
              <input
                type="date"
                name="paymentDate"
                className="form-control"
                value={paymentDetails.paymentDate}
                onChange={handlePaymentChange}
              />
            </div>
            <div className="d-flex justify-content-end">
              <Button
                variant="light"
                className="me-2"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </Button>
              <Button variant="primary" onClick={handleMakePayment}>
                Make Payment
              </Button>
            </div>
          </Modal.Body>
        </Modal>

        {/* Bulk Payment Modal */}
        <Modal
          show={showPayAllModal}
          onHide={() => setShowPayAllModal(false)}
          centered
          backdrop="static"
          keyboard={false}
        >
          <Modal.Header closeButton>
            <Modal.Title>Confirm Bulk Payment</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <p><strong>Total Selected Employees:</strong> {payAllDetails.totalEmployees}</p>
            <p><strong>Total Net Salary:</strong> ₹{payAllDetails.totalSalary}</p>
            <div className="form-group">
              <label className="form-label">Salary to Pay</label>
              <input
                type="number"
                className="form-control"
                value={payAllDetails.amountGiven}
                onChange={(e) =>
                  setPayAllDetails((prev) => ({
                    ...prev,
                    amountGiven: Number(e.target.value),
                  }))
                }
              />
            </div>
            <div className="form-group">
              <label className="form-label">Payment Method</label>
              <select
                className="form-select"
                value={payAllDetails.paymentMethod}
                onChange={(e) =>
                  setPayAllDetails((prev) => ({
                    ...prev,
                    paymentMethod: e.target.value,
                  }))
                }
              >
                <option value="Bank">Bank</option>
                <option value="Cash">Cash</option>
                <option value="UPI">UPI</option>
              </select>
            </div>
            <div className="d-flex justify-content-end">
              <Button
                variant="light"
                className="me-2"
                onClick={() => setShowPayAllModal(false)}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                onClick={() => {
                  console.log("Bulk Payment Submitted:", payAllDetails);
                  alert(
                    `Paid ₹${payAllDetails.amountGiven} to ${payAllDetails.totalEmployees} employees via ${payAllDetails.paymentMethod}.`
                  );
                  setEmployee(
                    employee.map((emp) =>
                      selectedEmployees.some((e) => e.id === emp.id)
                        ? {
                            ...emp,
                            status: "Paid",
                            paymentMethod: payAllDetails.paymentMethod,
                            paymentDate: new Date().toISOString().split("T")[0],
                          }
                        : emp
                    )
                  );
                  setSelectedEmployees([]);
                  setShowPayAllModal(false);
                }}
              >
                Pay
              </Button>
            </div>
          </Modal.Body>
        </Modal>
      </div>
    </div>
  );
};

export default SalaryTable;