import React from "react";

const AddDesignationModal = () => {
    return (
        <>
            <div id="add_designation" className="modal custom-modal fade" role="dialog">
                <div
                    className="modal-dialog modal-dialog-centered modal-lg"
                    role="document"
                >
                    <div className="modal-content shadow-lg border-0 rounded-4">
                        <div
                            className="modal-header text-white rounded-top-4"
                            style={{
                                background: "linear-gradient(to right,rgb(248, 126, 55), #feb47b)",
                                transition: "background 0.5s ease-in-out",
                            }}
                        >
                            <h5
                                className="modal-title fw-semibold text-white"
                                style={{
                                    transition: "transform 0.3s ease, opacity 0.3s ease",
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = "scale(1.05)";
                                    e.currentTarget.style.opacity = "0.9";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = "scale(1)";
                                    e.currentTarget.style.opacity = "1";
                                }}
                            >
                                Add Designation
                            </h5>
                            <button
                                type="button"
                                className="btn-close"
                                data-bs-dismiss="modal"
                                aria-label="Close"
                            >
                                <span aria-hidden="true">×</span>
                            </button>
                        </div>

                        <div className="modal-body px-5 py-4">
                            <form action="company">
                                <div className="row mb-4">
                                    <div className="col-sm-6 mx-auto">
                                        <div className="input-block mb-3">
                                            <label className="col-form-label fw-bold">
                                                Department Name
                                            </label>
                                            <select className="form-select shadow-sm rounded-pill" required
                                                style={{
                                                    transition: "all 0.3s ease",
                                                    border: "2px solid #ddd",
                                                }}
                                                onFocus={(e) => {
                                                    e.currentTarget.style.borderColor = "#ffa94d";
                                                    e.currentTarget.style.boxShadow = "0 0 10px rgba(255, 165, 0, 0.4)";
                                                }}
                                                onBlur={(e) => {
                                                    e.currentTarget.style.borderColor = "#ddd";
                                                    e.currentTarget.style.boxShadow = "none";
                                                }}
                                                onMouseEnter={(e) => {
                                                    e.currentTarget.style.backgroundColor = "#fff8f0";
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.currentTarget.style.backgroundColor = "#fff";
                                                }}>
                                                <option value="">Select Department</option>
                                                <option value="hr">Human Resources</option>
                                                <option value="sales">Sales</option>
                                                <option value="development">Development</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                                <div className="row mb-4">
                                    <div className="col-sm-6 mx-auto">
                                        <div className="input-block mb-3">
                                            <label className="col-form-label fw-bold">Designation Name</label>
                                            <input
                                                className="form-control shadow-sm rounded-pill"
                                                type="text"
                                                required
                                                style={{
                                                    transition: "all 0.3s ease",
                                                    border: "2px solid #ddd",
                                                }}
                                                onFocus={(e) => {
                                                    e.currentTarget.style.borderColor = "#ffa94d";
                                                    e.currentTarget.style.boxShadow = "0 0 10px rgba(255, 165, 0, 0.4)";
                                                }}
                                                onBlur={(e) => {
                                                    e.currentTarget.style.borderColor = "#ddd";
                                                    e.currentTarget.style.boxShadow = "none";
                                                }}
                                                onMouseEnter={(e) => {
                                                    e.currentTarget.style.backgroundColor = "#fff8f0";
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.currentTarget.style.backgroundColor = "#fff";
                                                }}
                                            />
                                        </div>
                                    </div>
                                </div>


                                <div className="submit-section text-center mt-4">
                                    <button
                                        className="btn btn-primary btn-lg px-5 rounded-pill shadow"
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

export default AddDesignationModal;
