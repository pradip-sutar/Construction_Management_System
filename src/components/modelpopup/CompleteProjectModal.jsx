import React from "react";
import { Link } from "react-router-dom";

const CompleteProjectModal = (props) => {
    return (
        <>
            {/* Cancel Modal */}
            <div className="modal custom-modal fade" id="complete_project" role="dialog">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-body">
                            <div className="form-header">
                                <h3>{props.Name}</h3>
                            </div>

                            {/* Reason Input Field */}
                            <div className="mb-3">
                                <label className="form-label">Add Description (Report) <span className="text-danger">*</span></label>
                                <input type="text" className="form-control" placeholder="Enter discussion point" />
                            </div>
                            <div className="mb-3" >
                                <label className="form-label">Upload Picture<span className="text-danger">*</span></label>
                                <input className="form-control" type="file" />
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

export default CompleteProjectModal;
