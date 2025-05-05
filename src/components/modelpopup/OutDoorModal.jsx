import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export const OutDoorModal = () => {
    const [fromDate, setFromDate] = useState(null);
    const [toDate, setToDate] = useState(null);
    const [time, setTime] = useState("");
    const [returnTime, setReturnTime] = useState("");
    const [outdoorFields, setOutdoorFields] = useState([{}]); // For dynamic blocks

    const addOutdoorField = () => {
        setOutdoorFields([...outdoorFields, {}]);
    };

    return (
        <div
            id="add_outdoor"
            className="modal custom-modal fade"
            role="dialog"
            aria-labelledby="add_outdoor"
        >
            <div className="modal-dialog modal-dialog-centered modal-lg" role="document">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">Apply Out Door Duty</h5>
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
                        <form>

                            {/* From & To */}
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label className="col-form-label">From</label>
                                    <input type="date" className="form-control" />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="col-form-label">To</label>
                                    <input type="date" className="form-control" />
                                </div>
                            </div>

                            {/* Time & Return Time */}
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label className="col-form-label">Time</label>
                                    <input
                                        type="time"
                                        className="form-control"
                                        value={time}
                                        onChange={(e) => setTime(e.target.value)}
                                    />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="col-form-label">Return Time</label>
                                    <input
                                        type="time"
                                        className="form-control"
                                        value={returnTime}
                                        onChange={(e) => setReturnTime(e.target.value)}
                                    />
                                </div>
                            </div>

                            {/* Multiple "Add Out Door" blocks */}
                            {outdoorFields.map((_, index) => (
                                <div key={index}>
                                    <h5 className="modal-title fw-bold">Add Out Door</h5>
                                    <div className="row">
                                        <div className="col-md-6 mb-3">
                                            <label className="col-form-label">Place</label>
                                            <input type="text" className="form-control" />
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <label className="col-form-label">With Whom</label>
                                            <input type="text" className="form-control" />
                                        </div>
                                    </div>
                                    <div className="mb-3">
                                        <label className="col-form-label">Purpose</label>
                                        <textarea rows={3} className="form-control" />
                                    </div>
                                </div>
                            ))}

                            {/* Plus Icon to Add Another Block */}
                            <div className="mb-3 text-end">
                                <button
                                    type="button"
                                    className="btn btn-outline-primary"
                                    onClick={addOutdoorField}
                                >
                                    + Add Another
                                </button>
                            </div>

                            {/* Submit */}
                            <div className="text-center">
                                <button className="btn btn-primary" type="submit">
                                    Submit
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};
