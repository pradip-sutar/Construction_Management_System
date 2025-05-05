import React, { useState } from "react";
import { Link } from "react-router-dom";
import EditSalaryModal from "../../../../../components/modelpopup/EditSalaryModal";
import DeleteModal from "../../../../../components/modelpopup/deletePopup";

const SalaryTable = () => {
  const [data, setData] = useState([
    {
      id: 1,
      serialNo: 1,
      presentDate: "2025-05-01",
      leaveSL: 2,
      leaveCL: 1,
      leaveEL: 3,
      totalDays: 30,
      otHours: 10,
      otAmount: 500,
      reimbTelephone: 50,
      reimbPetrol: 100,
      reimbMedical: 200,
      reimbConveyance: 150,
      reimbOvertime: 300,
      reimbOther: 50,
      deductAdvance: 100,
      deductLoan: 200,
      deductCanteen: 50,
      deductIncomeTax: 300,
      deductOther: 100,
      grossSalary: 5000,
      basic: 2000,
      hra: 800,
      conveyanceAllowances: 400,
      specialAllowance: 300,
      medicalAllowances: 200,
      lta: 150,
      otherAllowances: 150,
      deductESI: 50,
      deductProfessionalTax: 100,
      deductPFEmployer: 200,
      deductPFEmployee: 200,
      deductTDS: 300,
      totalDeduction: 850,
      netSalary: 4150,
      paymentType: "Bank Transfer",
      balance: 0,
    },
    {
      id: 2,
      serialNo: 2,
      presentDate: "2025-05-01",
      leaveSL: 1,
      leaveCL: 0,
      leaveEL: 2,
      totalDays: 31,
      otHours: 5,
      otAmount: 250,
      reimbTelephone: 75,
      reimbPetrol: 120,
      reimbMedical: 150,
      reimbConveyance: 100,
      reimbOvertime: 200,
      reimbOther: 25,
      deductAdvance: 0,
      deductLoan: 150,
      deductCanteen: 30,
      deductIncomeTax: 400,
      deductOther: 50,
      grossSalary: 6000,
      basic: 2500,
      hra: 1000,
      conveyanceAllowances: 500,
      specialAllowance: 400,
      medicalAllowances: 250,
      lta: 200,
      otherAllowances: 150,
      deductESI: 60,
      deductProfessionalTax: 120,
      deductPFEmployer: 250,
      deductPFEmployee: 250,
      deductTDS: 350,
      totalDeduction: 1030,
      netSalary: 4970,
      paymentType: "Bank Transfer",
      balance: 0,
    },
  ]);

  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

  const requestSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const sortedData = () => {
    const sorted = [...data];
    if (!sortConfig.key) return sorted;
    return sorted.sort((a, b) => {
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

  return (
    <>
      <div className="row">
        <div className="col-md-12">
          <div className="table-responsive">
            <style>
              {`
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
                  text-align: center;
                }
                .table tbody td {
                  padding: 14px 16px;
                  font-size: 0.95rem;
                  color: #333;
                  transition: background 0.2s ease;
                  border-bottom: 1px solid #e9ecef;
                  text-align: center;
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
                .btn-primary {
                  background: #007bff;
                  border: none;
                  padding: 6px 12px;
                  border-radius: 4px;
                  font-size: 0.9rem;
                  transition: background 0.3s ease;
                }
                .btn-primary:hover {
                  background: #0056b3;
                }
                .dropdown-menu {
                  border-radius: 6px;
                  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
                }
                .dropdown-item {
                  font-size: 0.9rem;
                  padding: 8px 16px;
                  transition: background 0.2s ease;
                }
                .dropdown-item:hover {
                  background: #e6f3ff;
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
            <div className="table-scroll-container">
              <table className="table table-striped">
                <thead>
                  <tr>
                    <th rowSpan="2" onClick={() => requestSort("serialNo")}>Sl.No</th>
                    <th rowSpan="2" onClick={() => requestSort("presentDate")}>Receive Date</th>
                    <th colSpan="3">Leave</th>
                    <th rowSpan="2" onClick={() => requestSort("totalDays")}>Total Days</th>
                    <th rowSpan="2" onClick={() => requestSort("otHours")}>OT Hours</th>
                    <th rowSpan="2" onClick={() => requestSort("otAmount")}>OT Amount</th>
                    <th colSpan="6">Reimbursement of the Month</th>
                    <th colSpan="5">Other Deduction of Month</th>
                    <th rowSpan="2" onClick={() => requestSort("grossSalary")}>Total Gross Salary/Month</th>
                    <th rowSpan="2" onClick={() => requestSort("basic")}>Basic</th>
                    <th rowSpan="2" onClick={() => requestSort("hra")}>HRA</th>
                    <th rowSpan="2" onClick={() => requestSort("conveyanceAllowances")}>Conveyance Allowances</th>
                    <th rowSpan="2" onClick={() => requestSort("specialAllowance")}>Special Allowance</th>
                    <th rowSpan="2" onClick={() => requestSort("medicalAllowances")}>Medical Allowances</th>
                    <th rowSpan="2" onClick={() => requestSort("lta")}>LTA</th>
                    <th rowSpan="2" onClick={() => requestSort("otherAllowances")}>Other Allowances</th>
                    <th colSpan="6">Fixed Deduction</th>
                    <th rowSpan="2" onClick={() => requestSort("netSalary")}>Net Salary</th>
                    <th rowSpan="2" onClick={() => requestSort("paymentType")}>Salary Paid Type</th>
                    <th rowSpan="2" onClick={() => requestSort("balance")}>Balance</th>
                    <th rowSpan="2">Payslip</th>
                  </tr>
                  <tr>
                    <th onClick={() => requestSort("leaveSL")}>SL</th>
                    <th onClick={() => requestSort("leaveCL")}>CL</th>
                    <th onClick={() => requestSort("leaveEL")}>EL</th>
                    <th onClick={() => requestSort("reimbTelephone")}>Telephone</th>
                    <th onClick={() => requestSort("reimbPetrol")}>Petrol</th>
                    <th onClick={() => requestSort("reimbMedical")}>Medical Bills</th>
                    <th onClick={() => requestSort("reimbConveyance")}>Conveyance</th>
                    <th onClick={() => requestSort("reimbOvertime")}>Over Time</th>
                    <th onClick={() => requestSort("reimbOther")}>Other</th>
                    <th onClick={() => requestSort("deductAdvance")}>Advance</th>
                    <th onClick={() => requestSort("deductLoan")}>Loan</th>
                    <th onClick={() => requestSort("deductCanteen")}>Canteen Fee</th>
                    <th onClick={() => requestSort("deductIncomeTax")}>Income Tax</th>
                    <th onClick={() => requestSort("deductOther")}>Other Deduction</th>
                    <th onClick={() => requestSort("deductESI")}>ESI</th>
                    <th onClick={() => requestSort("deductProfessionalTax")}>Professional Tax</th>
                    <th onClick={() => requestSort("deductPFEmployer")}>PF (Employer)</th>
                    <th onClick={() => requestSort("deductPFEmployee")}>PF (Employee)</th>
                    <th onClick={() => requestSort("deductTDS")}>TDS</th>
                    <th onClick={() => requestSort("totalDeduction")}>Total Deduction</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedData().map((record) => (
                    <tr key={record.id}>
                      <td>{record.serialNo}</td>
                      <td>{record.presentDate}</td>
                      <td>{record.leaveSL}</td>
                      <td>{record.leaveCL}</td>
                      <td>{record.leaveEL}</td>
                      <td>{record.totalDays}</td>
                      <td>{record.otHours}</td>
                      <td>${record.otAmount}</td>
                      <td>${record.reimbTelephone}</td>
                      <td>${record.reimbPetrol}</td>
                      <td>${record.reimbMedical}</td>
                      <td>${record.reimbConveyance}</td>
                      <td>${record.reimbOvertime}</td>
                      <td>${record.reimbOther}</td>
                      <td>${record.deductAdvance}</td>
                      <td>${record.deductLoan}</td>
                      <td>${record.deductCanteen}</td>
                      <td>${record.deductIncomeTax}</td>
                      <td>${record.deductOther}</td>
                      <td>${record.grossSalary}</td>
                      <td>${record.basic}</td>
                      <td>${record.hra}</td>
                      <td>${record.conveyanceAllowances}</td>
                      <td>${record.specialAllowance}</td>
                      <td>${record.medicalAllowances}</td>
                      <td>${record.lta}</td>
                      <td>${record.otherAllowances}</td>
                      <td>${record.deductESI}</td>
                      <td>${record.deductProfessionalTax}</td>
                      <td>${record.deductPFEmployer}</td>
                      <td>${record.deductPFEmployee}</td>
                      <td>${record.deductTDS}</td>
                      <td>${record.totalDeduction}</td>
                      <td>${record.netSalary}</td>
                      <td>{record.paymentType}</td>
                      <td>${record.balance}</td>
                      <td>
                        <Link className="btn btn-sm btn-primary" to="/salary-view">
                          Generate Slip
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <EditSalaryModal />
      <DeleteModal Name="Delete Salary" />
    </>
  );
};

export default SalaryTable;