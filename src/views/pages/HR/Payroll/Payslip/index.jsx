import React from "react";
import Breadcrumbs from "../../../../../components/Breadcrumbs";
import { Applogo } from "../../../../../Routes/ImagePath";

const PaySlip = () => {
  return (
    <div className="page-wrapper">
      <div className="content container-fluid">
        <Breadcrumbs
          maintitle="Payslip"
          title="Dashboard"
          subtitle="Payslip"
          modal="#add_categories"
          name="Add Salary"
        />

        <div className="row">
          <div className="col-md-12">
            <div className="card">
              <div className="card-body">
                <style>
                  {`
                    .payslip-header {
                      display: flex;
                      justify-content: space-between;
                      align-items: center;
                      margin-bottom: 20px;
                      border-bottom: 1px solid #e9ecef;
                      padding-bottom: 10px;
                    }
                    .company-info {
                      display: flex;
                      align-items: center;
                      gap: 15px;
                    }
                    .company-info img {
                      width: 50px;
                      height: auto;
                    }
                    .company-info div {
                      font-size: 0.9rem;
                      line-height: 1.4;
                    }
                    .company-info .company-name {
                      font-size: 1.2rem;
                      font-weight: bold;
                      color: #003366;
                    }
                    .payslip-title {
                      font-size: 1.1rem;
                      font-weight: bold;
                      text-align: right;
                    }
                    .employee-summary {
                      display: flex;
                      justify-content: space-between;
                      margin-bottom: 20px;
                      padding: 15px;
                      border: 1px solid #e9ecef;
                      border-radius: 5px;
                      background-color: #f8f9fa;
                    }
                    .employee-details {
                      font-size: 0.95rem;
                    }
                    .employee-details strong {
                      display: inline-block;
                      width: 120px;
                    }
                    .net-pay-box {
                      background-color: #dbefdb;
                      padding: 10px 20px;
                      border-radius: 5px;
                      text-align: center;
                      font-weight: bold;
                      font-size: 1.2rem;
                      color: #333;
                    }
                    .net-pay-box small {
                      display: block;
                      font-size: 0.8rem;
                      font-weight: normal;
                    }
                    .days-info {
                      font-size: 0.9rem;
                      text-align: right;
                      margin-top: 10px;
                    }
                    .pf-uan {
                      display: flex;
                      justify-content: space-between;
                      margin-bottom: 20px;
                      font-size: 0.95rem;
                    }
                    .pf-uan strong {
                      display: inline-block;
                      width: 120px;
                    }
                    .earnings-deductions h4 {
                      font-size: 1.1rem;
                      margin-bottom: 10px;
                      font-weight: bold;
                    }
                    .table {
                      font-size: 0.9rem;
                      margin-bottom: 0;
                    }
                    .table thead th {
                      background-color: #003366;
                      color: white;
                      font-weight: bold;
                      text-align: center;
                      padding: 8px;
                      font-size: 0.85rem;
                      border: none;
                    }
                    .table tbody td {
                      padding: 8px;
                      border: 1px solid #dee2e6;
                      vertical-align: middle;
                    }
                    .table .total-row {
                      font-weight: bold;
                      background-color: #f8f9fa;
                    }
                    .net-payable {
                      display: flex;
                      justify-content: space-between;
                      align-items: center;
                      margin-top: 20px;
                      padding: 15px;
                      border: 1px solid #e9ecef;
                      border-radius: 5px;
                      background-color: #f8f9fa;
                    }
                    .net-payable-text {
                      font-size: 1.1rem;
                      font-weight: bold;
                    }
                    .net-payable-amount {
                      background-color: #dbefdb;
                      padding: 10px 20px;
                      border-radius: 5px;
                      font-weight: bold;
                      font-size: 1.2rem;
                    }
                    .amount-in-words {
                      margin-top: 10px;
                      font-size: 0.95rem;
                      font-style: italic;
                    }
                    .amount-in-words strong {
                      font-weight: bold;
                    }
                  `}
                </style>

                {/* Header Section */}
                <div className="payslip-header">
                  <div className="company-info">
                    <img src={Applogo} alt="Logo" />
                    <div>
                      <div className="company-name">VichaarLab</div>
                      <div>3864 Quiet Valley Lane,</div>
                      <div>Sherman Oaks, CA, 91403</div>
                    </div>
                  </div>
                  <div className="payslip-title">
                    Payslip for the Month<br />Feb 2019
                  </div>
                </div>

                {/* Employee Summary Section */}
                <div className="employee-summary">
                  <div className="employee-details">
                    <h4 className="mb-3">EMPLOYEE SUMMARY</h4>
                    <p><strong>Employee Name</strong>: John Doe</p>
                    <p><strong>Designation</strong>: Web Designer</p>
                    <p><strong>Employee ID</strong>: FT-0009</p>
                    <p><strong>Joining Date</strong>: 1 Jan 2023</p>
                    <p><strong>Pay Period</strong>: Feb 2019</p>
                    <p><strong>Pay Date</strong>: 28/02/2019</p>
                  </div>
                  <div>
                    <div className="net-pay-box">
                      $ 59,698.00
                      <small>Employee Net Pay</small>
                    </div>
                    <div className="days-info">
                      Paid Days: 28<br />
                      LOP Days: 0
                    </div>
                  </div>
                </div>

                {/* PF and UAN Section */}
                <div className="pf-uan">
                  <div>
                    <strong>PF A/C Number</strong>: Not Available
                  </div>
                  <div>
                    <strong>UAN</strong>: Not Available
                  </div>
                </div>

                {/* Earnings and Deductions Section */}
                <div className="earnings-deductions">
                  <h4>EARNINGS AND DEDUCTIONS</h4>
                  <table className="table table-bordered">
                    <thead>
                      <tr>
                        <th>EARNINGS</th>
                        <th>AMOUNT</th>
                        <th>YTD</th>
                        <th></th>
                        <th>DEDUCTIONS</th>
                        <th>AMOUNT</th>
                        <th>YTD</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Basic Salary</td>
                        <td>$ 6,500.00</td>
                        <td>$ 13,000.00</td>
                        <td></td>
                        <td>Tax Deducted at Source (T.D.S.)</td>
                        <td>$ 0.00</td>
                        <td>$ 0.00</td>
                      </tr>
                      <tr>
                        <td>House Rent Allowance (H.R.A.)</td>
                        <td>$ 55.00</td>
                        <td>$ 110.00</td>
                        <td></td>
                        <td>Provident Fund</td>
                        <td>$ 0.00</td>
                        <td>$ 0.00</td>
                      </tr>
                      <tr>
                        <td>Conveyance</td>
                        <td>$ 55.00</td>
                        <td>$ 110.00</td>
                        <td></td>
                        <td>ESI</td>
                        <td>$ 0.00</td>
                        <td>$ 0.00</td>
                      </tr>
                      <tr>
                        <td>Other Allowance</td>
                        <td>$ 55.00</td>
                        <td>$ 110.00</td>
                        <td></td>
                        <td>Loan</td>
                        <td>$ 300.00</td>
                        <td>$ 600.00</td>
                      </tr>
                      <tr className="total-row">
                        <td><strong>Total Earnings</strong></td>
                        <td><strong>$ 6,665.00</strong></td>
                        <td></td>
                        <td></td>
                        <td><strong>Total Deductions</strong></td>
                        <td><strong>$ 300.00</strong></td>
                        <td></td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Total Net Payable Section */}
                <div className="net-payable">
                  <div className="net-payable-text">
                    TOTAL NET PAYABLE<br />
                    Gross Earnings - Total Deductions
                  </div>
                  <div className="net-payable-amount">
                    $ 59,698.00
                  </div>
                </div>

                {/* Amount in Words */}
                <div className="amount-in-words">
                  <strong>Amount in Words</strong>: Fifty nine thousand six hundred and ninety eight only.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaySlip;