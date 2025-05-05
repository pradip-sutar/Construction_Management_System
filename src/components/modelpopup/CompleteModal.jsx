import React from "react";
import { Link } from "react-router-dom";

const CompleteModal = (props) => {
    return (
        <>
            {/* Cancel Modal */}
            <div className="modal custom-modal fade" id="complete" role="dialog">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-body">
                            <div className="form-header">
                                <h3>{props.Name}</h3>
                                <p>Are you sure you want to complete?</p>
                            </div>

                            {/* Reason Input Field */}
                            <div className="mb-3">
                                <label className="form-label">Add discussion point <span className="text-danger">*</span></label>
                                <input type="text" className="form-control" placeholder="Enter discussion point" />
                            </div>

                            <div className="modal-btn complete-action ">
                                <div className="row d-flex justify-content-center">
                                    <div className="col-6 ">
                                        <Link
                                            to="#"
                                            data-bs-dismiss="modal"
                                            className="btn btn-primary cancel-btn w-100"
                                        >
                                            Complete
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default CompleteModal;
