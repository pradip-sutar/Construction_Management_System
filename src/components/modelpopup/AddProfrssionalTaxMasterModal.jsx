import React from "react";

const AddProfrssionalTaxMasterModal = () => {


    return (
        <>
            <div id="add_profTax" className="modal custom-modal fade" role="dialog">
                <div
                    className="modal-dialog modal-dialog-centered modal-dialog"
                    role="document"
                >
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">Add Professional Tax Master</h5>
                            <button
                                type="button"
                                className="btn-close"
                                data-bs-dismiss="modal"
                                aria-label="Close"
                            >
                                <span aria-hidden="true">×</span>
                            </button>
                        </div>
                        <div className="modal-body">
                            <form action="company">
                                {/* --- Basic Company Info --- */}
                                <div className="row">
                                    <div className="d-flex justify-content-between">
                                        <div className="col-5">
                                            <div className="input-block mb-3">
                                                <label className="col-form-label fw-bold">Min Salary</label>
                                                <input className="form-control" type="number" required />
                                            </div>
                                        </div>
                                        <div className="col-5">
                                            <div className="input-block mb-3">
                                                <label className="col-form-label fw-bold">Max Salary</label>
                                                <input className="form-control" type="number" required />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-12">
                                        <div className="input-block mb-3">
                                            <label className="col-form-label fw-bold">Amount</label>
                                            <input className="form-control" type="tmumberxt" required />
                                        </div>
                                    </div>
                                </div>

                                {/* --- Submit Button --- */}
                                <div className="submit-section text-center mt-4">
                                    <button
                                        className="btn btn-primary submit-btn px-5"
                                        data-bs-dismiss="modal"
                                        aria-label="Close"
                                        type="submit"
                                    >
                                        Submit
                                    </button>
                                </div>

                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default AddProfrssionalTaxMasterModal;
