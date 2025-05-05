// import React, { useState, useEffect } from "react";

// const AddSalaryModal = () => {
//   const [grossSalary, setGrossSalary] = useState("");
//   const [components, setComponents] = useState({
//     basic: "",
//     hra: "",
//     conveyance: "",
//     special: "",
//     education: "",
//     medical: "",
//     lta: "",
//     other: "",
//   });

//   const [deductionPercents, setDeductionPercents] = useState({
//     pfEmployer: "",
//     pfEmployee: "",
//     esi: "",
//   });

//   const [professionalTax, setProfessionalTax] = useState(0);
//   const [isManualPTax, setIsManualPTax] = useState(false);

//   const professionalTaxSlabs = [
//     { max: 2999, amount: 0 },
//     { max: 3000, amount: 80 },
//     { max: 6000, amount: 120 },
//     { max: 9000, amount: 160 },
//     { max: Infinity, amount: 200 },
//   ];

//   const taxSlabs = [
//     { min: 150000, max: 300000, rate: 0.10 },
//     { min: 300001, max: 500000, rate: 0.20 },
//     { min: 500001, max: Infinity, rate: 0.30 },
//   ];

//   const surcharge = {
//     threshold: 1000000,
//     rate: 0.10,
//   };

//   useEffect(() => {
//     const salary = parseFloat(grossSalary) || 0;
//     if (!isManualPTax) {
//       const slab = professionalTaxSlabs.find((s) => salary <= s.max);
//       setProfessionalTax(slab ? slab.amount : 0);
//     }
//   }, [grossSalary, isManualPTax]);

//   const handleComponentChange = (e) => {
//     const { name, value } = e.target;
//     setComponents({ ...components, [name]: value });
//   };

//   const handleDeductionChange = (e) => {
//     const { name, value } = e.target;
//     setDeductionPercents({
//       ...deductionPercents,
//       [name]: parseFloat(value) || 0,
//     });
//   };

//   const calculateComponentAmount = (percentage) => {
//     const perc = parseFloat(percentage);
//     return !isNaN(perc) ? ((perc / 100) * grossSalary).toFixed(2) : "0.00";
//   };

//   const totalEarnings = Object.values(components).reduce((sum, perc) => {
//     const p = parseFloat(perc);
//     return sum + (!isNaN(p) ? (p / 100) * grossSalary : 0);
//   }, 0);

//   const basicSalary = parseFloat(components.basic) || 0;
//   const basicAmount = (basicSalary / 100) * grossSalary;

//   const pfEmployer = (deductionPercents.pfEmployer / 100) * basicAmount;
//   const pfEmployee = (deductionPercents.pfEmployee / 100) * basicAmount;
//   const esi = grossSalary <= 21000 ? (deductionPercents.esi / 100) * grossSalary : 0;

//   const totalDeductions = pfEmployer + pfEmployee + esi + professionalTax;

//   const calculateIncomeTax = (annualIncome) => {
//     let tax = 0;

//     for (const slab of taxSlabs) {
//       if (annualIncome > slab.min) {
//         const taxableIncome = Math.min(annualIncome, slab.max) - slab.min;
//         tax += taxableIncome * slab.rate;
//       }
//     }

//     if (annualIncome > surcharge.threshold) {
//       tax += tax * surcharge.rate;
//     }

//     return tax;
//   };

//   const netSalary = grossSalary - totalDeductions;

//   return (
//     <div id="add_salary" className="modal custom-modal fade" role="dialog">
//       <div className="modal-dialog modal-dialog-centered modal-lg" role="document">
//         <div className="modal-content border-0  rounded-3">
//           <div
//             className="modal-header text-white rounded-top-4"
//             style={{
//               background: "linear-gradient(to right,rgb(248, 126, 55), #feb47b)",
//               transition: "background 0.5s ease-in-out",
//             }}
//           >
//             <h5
//               className="modal-title fw-semibold text-white"
//               style={{
//                 transition: "transform 0.3s ease, opacity 0.3s ease",
//               }}
//               onMouseEnter={(e) => {
//                 e.currentTarget.style.transform = "scale(1.05)";
//                 e.currentTarget.style.opacity = "0.9";
//               }}
//               onMouseLeave={(e) => {
//                 e.currentTarget.style.transform = "scale(1)";
//                 e.currentTarget.style.opacity = "1";
//               }}
//             >
//               Add Staff Salary
//             </h5>
//             <button
//               type="button"
//               className="btn-close"
//               data-bs-dismiss="modal"
//               aria-label="Close"
//             >
//               <span aria-hidden="true">×</span>
//             </button>
//           </div>
//           <div className="modal-body bg-light">
//             <form>
//               <div className="row mb-3">
//                 <div className="col-sm-6">
//                   <label className="form-label fw-semibold">Gross Salary</label>
//                   <input
//                     type="number"
//                     className="form-control form-control-lg"
//                     value={grossSalary}
//                     onChange={(e) => {
//                       setGrossSalary(parseFloat(e.target.value) || 0);
//                       setIsManualPTax(false);
//                     }}
//                     placeholder="Enter Gross Salary"
//                   />
//                 </div>
//               </div>

//               <div className="row">
//                 {/* Earnings Section */}
//                 <div className="col-md-6">
//                   <div className="card shadow-sm mb-3">
//                     <div className="card-header bg-success text-white fw-bold">Earnings (% of Gross)</div>
//                     <div className="card-body">
//                       {Object.keys(components).map((key) => (
//                         <div className="mb-3" key={key}>
//                           <label className="form-label text-capitalize">
//                             {key.replace(/([A-Z])/g, " $1")} (%)
//                           </label>
//                           <input
//                             type="number"
//                             className="form-control"
//                             name={key}
//                             value={components[key]}
//                             onChange={handleComponentChange}
//                           />
//                           <div className="form-text text-success">₹ {calculateComponentAmount(components[key])}</div>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 </div>

//                 {/* Deductions Section */}
//                 <div className="col-md-6">
//                   <div className="card shadow-sm mb-3">
//                     <div className="card-header bg-danger text-white fw-bold">Deductions</div>
//                     <div className="card-body">
//                       <div className="mb-3">
//                         <label className="form-label">PF (Employer %)</label>
//                         <input
//                           type="number"
//                           className="form-control"
//                           name="pfEmployer"
//                           value={deductionPercents.pfEmployer}
//                           onChange={handleDeductionChange}
//                         />
//                         <div className="form-text text-danger">₹ {pfEmployer.toFixed(2)}</div>
//                       </div>

//                       <div className="mb-3">
//                         <label className="form-label">PF (Employee %)</label>
//                         <input
//                           type="number"
//                           className="form-control"
//                           name="pfEmployee"
//                           value={deductionPercents.pfEmployee}
//                           onChange={handleDeductionChange}
//                         />
//                         <div className="form-text text-danger">₹ {pfEmployee.toFixed(2)}</div>
//                       </div>

//                       <div className="mb-3">
//                         <label className="form-label">ESI (%)</label>
//                         <input
//                           type="number"
//                           className="form-control"
//                           name="esi"
//                           value={deductionPercents.esi}
//                           onChange={handleDeductionChange}
//                         />
//                         <div className="form-text text-danger">₹ {esi.toFixed(2)}</div>
//                       </div>

//                       <div className="border-top pt-2 mt-2">
//                         <div className="mb-2">Professional Tax: <strong>₹ {professionalTax.toFixed(2)}</strong></div>
//                         <div className="fw-bold">Total Deductions: ₹ {totalDeductions.toFixed(2)}</div>
//                         <div className="fw-bold text-success">Net Salary (Monthly): ₹ {netSalary.toFixed(2)}</div>
//                         <div className="text-muted">Gross Salary (Yearly): ₹ {(grossSalary * 12).toFixed(2)}</div>
//                         <div className="text-muted">Income Tax (Yearly): ₹ {calculateIncomeTax(grossSalary * 12).toFixed(2)}</div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>   

//               <div className="submit-section text-end">
//                 <button className="btn btn-primary btn-lg" data-bs-dismiss="modal" type="reset">
//                   Submit
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AddSalaryModal;
