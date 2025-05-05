import React from "react";
import { Link } from "react-router-dom";

const CancelModal = (props) => {
    return (
        <>
            {/* Cancel Modal */}
            <div className="modal custom-modal fade" id="cancel" role="dialog">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-body">
                            <div className="form-header">
                                <h3>{props.Name}</h3>
                                <p>Are you sure you want to cancel?</p>
                            </div>

                            {/* Reason Input Field */}
                            <div className="mb-3">
                                <label className="form-label">Reason for cancellation <span className="text-danger">*</span></label>
                                <input type="text" className="form-control" placeholder="Enter reason" />
                            </div>

                            <div className="modal-btn cancel-action ">
                                <div className="row d-flex justify-content-center">
                                    <div className="col-6 ">
                                        <Link
                                            to="#"
                                            data-bs-dismiss="modal"
                                            className="btn btn-primary cancel-btn w-100"
                                        >
                                            Cencel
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

export default CancelModal;
