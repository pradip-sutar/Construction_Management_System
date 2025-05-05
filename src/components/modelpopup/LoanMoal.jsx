import React from "react";

const LoanModal = () => {


    return (
        <>
            <div id="add_loan" className="modal custom-modal fade" role="dialog">
                <div
                    className="modal-dialog modal-dialog-centered modal-md"
                    role="document"
                >
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">Loann Form</h5>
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
                                        <div className="col-sm-6 ">
                                            <div className="input-block mb-3">
                                                <label className="col-form-label fw-bold">Enter Name</label>
                                                <input className="form-control" type="text" required />
                                            </div>
                                        </div>
                                        <div className="col-sm-6 ps-2">
                                            <div className="input-block mb-3">
                                                <label className="col-form-label fw-bold">Loan Amount</label>
                                                <input className="form-control" type="number" required />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="d-flex justify-content-between">
                                        <div className="col-sm-6 ">
                                            <div className="input-block mb-3">
                                                <label className="col-form-label fw-bold">Date</label>
                                                <input className="form-control" type="Date" required />
                                            </div>
                                        </div>
                                        <div className="col-sm-6 ps-2">
                                            <div className="input-block mb-3">
                                                <label className="col-form-label fw-bold">Return Date</label>
                                                <input className="form-control" type="Date" required />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-sm-12">
                                        <div className="input-block mb-3">
                                            <label className="col-form-label fw-bold">Loan Purpose</label>
                                            <textarea className="form-control" rows="2" required></textarea>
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

export default LoanModal;
