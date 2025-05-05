import React, { useState, useEffect } from "react";
import Breadcrumbs from "../../../components/Breadcrumbs";
import { Button, Modal, OverlayTrigger, Tooltip } from "react-bootstrap";

const SalaryMasters = () => {
  const [grossSalary, setGrossSalary] = useState("");
  const [grade, setGrade] = useState("");
  const [components, setComponents] = useState({
    basic: "",
    hra: "",
    conveyance: "",
    special: "",
    education: "",
    medical: "",
    lta: "",
    other: "",
  });
  const [deductionPercents, setDeductionPercents] = useState({
    pfEmployer: "",
    pfEmployee: "",
    esi: "",
  });
  const [professionalTax, setProfessionalTax] = useState(0);
  const [isManualPTax, setIsManualPTax] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);

  const professionalTaxSlabs = [
    { max: 2999, amount: 0 },
    { max: 3000, amount: 80 },
    { max: 6000, amount: 120 },
    { max: 9000, amount: 160 },
    { max: Infinity, amount: 200 },
  ];

  const taxSlabs = [
    { min: 150000, max: 300000, rate: 0.1 },
    { min: 300001, max: 500000, rate: 0.2 },
    { min: 500001, max: Infinity, rate: 0.3 },
  ];

  const surcharge = {
    threshold: 1000000,
    rate: 0.1,
  };

  useEffect(() => {
    const salary = parseFloat(grossSalary) || 0;
    if (!isManualPTax) {
      const slab = professionalTaxSlabs.find((s) => salary <= s.max);
      setProfessionalTax(slab ? slab.amount : 0);
    }
  }, [grossSalary, isManualPTax]);

  const handleComponentChange = (e) => {
    const { name, value } = e.target;
    setComponents({ ...components, [name]: value });
  };

  const handleDeductionChange = (e) => {
    const { name, value } = e.target;
    setDeductionPercents({
      ...deductionPercents,
      [name]: parseFloat(value) || 0,
    });
  };

  const calculateComponentAmount = (percentage) => {
    const perc = parseFloat(percentage);
    return !isNaN(perc) ? ((perc / 100) * grossSalary).toFixed(2) : "0.00";
  };

  const basicSalary = parseFloat(components.basic) || 0;
  const basicAmount = (basicSalary / 100) * grossSalary;

  const pfEmployer = (deductionPercents.pfEmployer / 100) * basicAmount;
  const pfEmployee = (deductionPercents.pfEmployee / 100) * basicAmount;
  const esi = grossSalary <= 21000 ? (deductionPercents.esi / 100) * grossSalary : 0;

  const totalDeductions = pfEmployer + pfEmployee + esi + professionalTax;
  const netSalary = grossSalary - totalDeductions;

  const calculateIncomeTax = (annualIncome) => {
    let tax = 0;
    for (const slab of taxSlabs) {
      if (annualIncome > slab.min) {
        const taxableIncome = Math.min(annualIncome, slab.max) - slab.min;
        tax += taxableIncome * slab.rate;
      }
    }
    if (annualIncome > surcharge.threshold) {
      tax += tax * surcharge.rate;
    }
    return tax;
  };

  const handleReset = () => {
    setShowResetModal(true);
  };

  const confirmReset = () => {
    setGrossSalary("");
    setGrade("");
    setComponents({
      basic: "",
      hra: "",
      conveyance: "",
      special: "",
      education: "",
      medical: "",
      lta: "",
      other: "",
    });
    setDeductionPercents({
      pfEmployer: "",
      pfEmployee: "",
      esi: "",
    });
    setProfessionalTax(0);
    setIsManualPTax(false);
    setShowResetModal(false);
  };

  const cancelReset = () => {
    setShowResetModal(false);
  };

  const renderTooltip = (text) => (
    <Tooltip>{text}</Tooltip>
  );

  return (
    <div className="page-wrapper mt-2">
      <style>
        {`
          .content.container-fluid {
            max-width: 1300px;
            margin: 0 auto;
            padding: 0 15px;
          }
          .card {
            background: #ffffff;
            border-radius: 12px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
            transition: transform 0.3s ease, box-shadow 0.3s ease;
          }
          .card:hover {
            transform: translateY(-6px);
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
          }
          .card-header {
            border-top-left-radius: 10px;
            border-top-right-radius: 10px;
            padding: 1rem 1.5rem;
            font-size: 1.1rem;
          }
          .form-control, .form-select {
            font-size: 0.95rem;
            border-radius: 6px;
            padding: 10px;
            transition: border-color 0.3s ease;
          }
          .form-control:focus, .form-select:focus {
            border-color: #007bff;
            box-shadow: 0 0 5px rgba(0, 123, 255, 0.3);
          }
          .form-label {
            font-weight: 500;
            color: #333;
            margin-bottom: 0.5rem;
          }
          .form-text {
            font-size: 0.85rem;
            margin-top: 0.25rem;
          }
          .btn-primary {
            background: #28a745;
            border: none;
            padding: 10px 20px;
            border-radius: 6px;
            font-size: 1rem;
            transition: background 0.3s ease;
          }
          .btn-primary:hover {
            background: #218838;
          }
          .btn-secondary {
            background: #6c757d;
            border: none;
            padding: 10px 20px;
            border-radius: 6px;
            font-size: 1rem;
            transition: background 0.3s ease;
          }
          .btn-secondary:hover {
            background: #5a6268;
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
          .summary-card {
            background: #ffffff;
            border-radius: 12px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
            padding: 1.5rem;
          }
          .summary-card p {
            font-size: 1.1rem;
            margin-bottom: 0.75rem;
          }
        `}
      </style>
      <div className="content container-fluid">
        <Breadcrumbs
          maintitle="Add Staff Salary"
          title="Dashboard"
          subtitle="Salary Master"
        />

        <form>
          <div className="mb-4 row">
            <div className="col-md-6">
              <label className="form-label fw-semibold">Gross Salary</label>
              <OverlayTrigger
                placement="top"
                overlay={renderTooltip("Enter the total monthly gross salary")}
              >
                <input
                  type="number"
                  className="form-control form-control-lg"
                  value={grossSalary}
                  onChange={(e) => {
                    setGrossSalary(parseFloat(e.target.value) || 0);
                    setIsManualPTax(false);
                  }}
                  placeholder="Enter Gross Salary"
                />
              </OverlayTrigger>
            </div>
            <div className="col-md-6">
              <label className="form-label fw-semibold">Grade</label>
              <OverlayTrigger
                placement="top"
                overlay={renderTooltip("Select the salary grade for the employee")}
              >
                <select
                  className="form-select form-select-lg fs-6"
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                >
                  <option value="">Select Grade</option>
                  <option value="gradeA">Grade A</option>
                  <option value="gradeB">Grade B</option>
                  <option value="gradeC">Grade C</option>
                </select>
              </OverlayTrigger>
            </div>
          </div>

          <div className="row">
            {/* Earnings Section */}
            <div className="col-md-6">
              <div className="card shadow-sm mb-4">
                <div className="card-header bg-primary text-white fw-bold">Earnings (% of Gross)</div>
                <div className="card-body">
                  {Object.keys(components).map((key) => (
                    <div className="mb-3" key={key}>
                      <label className="form-label text-capitalize">
                        {key.replace(/([A-Z])/g, " $1")} (%)
                      </label>
                      <OverlayTrigger
                        placement="top"
                        overlay={renderTooltip(`Enter percentage for ${key.replace(/([A-Z])/g, " $1").toLowerCase()}`)}
                      >
                        <input
                          type="number"
                          className="form-control"
                          name={key}
                          value={components[key]}
                          onChange={handleComponentChange}
                          placeholder={`Enter ${key} %`}
                        />
                      </OverlayTrigger>
                      <div className="form-text text-success">
                        ₹ {calculateComponentAmount(components[key])}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Deductions Section */}
            <div className="col-md-6">
              <div className="card shadow-sm mb-4">
                <div className="card-header bg-primary text-white fw-bold">Deductions</div>
                <div className="card-body">
                  <div className="mb-3">
                    <label className="form-label">PF (Employer %)</label>
                    <OverlayTrigger
                      placement="top"
                      overlay={renderTooltip("Employer's contribution to Provident Fund as a percentage of basic salary")}
                    >
                      <input
                        type="number"
                        className="form-control"
                        name="pfEmployer"
                        value={deductionPercents.pfEmployer}
                        onChange={handleDeductionChange}
                        placeholder="Enter PF Employer %"
                      />
                    </OverlayTrigger>
                    <div className="form-text text-danger">₹ {pfEmployer.toFixed(2)}</div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">PF (Employee %)</label>
                    <OverlayTrigger
                      placement="top"
                      overlay={renderTooltip("Employee's contribution to Provident Fund as a percentage of basic salary")}
                    >
                      <input
                        type="number"
                        className="form-control"
                        name="pfEmployee"
                        value={deductionPercents.pfEmployee}
                        onChange={handleDeductionChange}
                        placeholder="Enter PF Employee %"
                      />
                    </OverlayTrigger>
                    <div className="form-text text-danger">₹ {pfEmployee.toFixed(2)}</div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">ESI (%)</label>
                    <OverlayTrigger
                      placement="top"
                      overlay={renderTooltip("Employee State Insurance percentage, applicable if gross salary ≤ ₹21,000")}
                    >
                      <input
                        type="number"
                        className="form-control"
                        name="esi"
                        value={deductionPercents.esi}
                        onChange={handleDeductionChange}
                        placeholder="Enter ESI %"
                      />
                    </OverlayTrigger>
                    <div className="form-text text-danger">₹ {esi.toFixed(2)}</div>
                  </div>
                </div>
              </div>

              <div className="summary-card">
                <p>Professional Tax: <strong>₹ {professionalTax.toFixed(2)}</strong></p>
                <p className="fw-bold">Total Deductions: <strong>₹ {totalDeductions.toFixed(2)}</strong></p>
                <p className="fw-bold text-success">Net Salary (Monthly): <strong>₹ {netSalary.toFixed(2)}</strong></p>
                <p className="text-muted">Gross Salary (Yearly): <strong>₹ {(grossSalary * 12).toFixed(2)}</strong></p>
                <p className="text-muted">Income Tax (Yearly): <strong>₹ {calculateIncomeTax(grossSalary * 12).toFixed(2)}</strong></p>
              </div>
            </div>
          </div>

          <div className="text-end mt-4">
            <Button variant="primary" className="me-2" type="submit">
              Submit
            </Button>
            <Button variant="secondary" onClick={handleReset}>
              Reset
            </Button>
          </div>
        </form>

        {/* Reset Confirmation Modal */}
        <Modal
          show={showResetModal}
          onHide={cancelReset}
          centered
          backdrop="static"
          keyboard={false}
        >
          <Modal.Header closeButton>
            <Modal.Title>Confirm Reset</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            Are you sure you want to reset all fields? This action cannot be undone.
          </Modal.Body>
          <Modal.Footer>
            <Button variant="light" onClick={cancelReset}>
              Cancel
            </Button>
            <Button variant="primary" onClick={confirmReset}>
              Reset
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </div>
  );
};

export default SalaryMasters;