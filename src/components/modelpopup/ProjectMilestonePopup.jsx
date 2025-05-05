import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const ProjectMilestonePopup = () => {
    const [milestones, setMilestones] = useState([
        {
            title: "",
            description: "",
            startDate: null,
            status: "Pending",
            subMilestones: [],
        },
    ]);

    const addMilestone = () => {
        setMilestones([
            ...milestones,
            {
                title: "",
                description: "",
                startDate: null,
                status: "Pending",
                subMilestones: [],
            },
        ]);
    };

    const handleMilestoneChange = (index, field, value) => {
        const updated = [...milestones];
        updated[index][field] = value;
        setMilestones(updated);
    };

    const addSubMilestone = (milestoneIndex) => {
        const updated = [...milestones];
        updated[milestoneIndex].subMilestones.push({
            title: "",
            description: "",
            startDate: null,
            status: "Pending",
            works: [], // Adding works to each sub-milestone
        });
        setMilestones(updated);
    };

    const handleSubMilestoneChange = (milestoneIndex, subIndex, field, value) => {
        const updated = [...milestones];
        updated[milestoneIndex].subMilestones[subIndex][field] = value;
        setMilestones(updated);
    };

    const addWork = (milestoneIndex, subIndex) => {
        const updated = [...milestones];
        updated[milestoneIndex].subMilestones[subIndex].works.push({
            work: "",
            description: "",
            startDate: null,
            status: "Pending",
        });
        setMilestones(updated);
    };

    const handleWorkChange = (milestoneIndex, subIndex, workIndex, field, value) => {
        const updated = [...milestones];
        updated[milestoneIndex].subMilestones[subIndex].works[workIndex][field] = value;
        setMilestones(updated);
    };

    return (
        <>
            <div id="add_milestone" className="modal custom-modal fade" role="dialog">
                <div className="modal-dialog modal-dialog-centered modal-lg" role="document">
                    <div className="modal-content p-4">
                        <div className="modal-header border-0 pb-0">
                            <div>
                                <h4 className="modal-title fw-bold">Add New Milestone</h4>
                                <p className="text-muted m-0">Create a new milestone for this project</p>
                            </div>
                            <button
                                type="button"
                                className="btn-close"
                                data-bs-dismiss="modal"
                                aria-label="Close"
                            ></button>
                        </div>

                        <div className="modal-body">
                            <form>
                                {milestones.map((milestone, mIndex) => (
                                    <div key={mIndex} className="border p-3 mb-4 rounded">
                                        {/* Milestone Title */}
                                        <div className="mb-3">
                                            <label className="form-label fw-semibold">Milestone Title</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Enter milestone title"
                                                value={milestone.title}
                                                onChange={(e) =>
                                                    handleMilestoneChange(mIndex, "title", e.target.value)
                                                }
                                            />
                                            <small className="text-muted">A clear, concise name for this milestone.</small>
                                        </div>

                                        {/* Sub Milestones */}
                                        {milestone.subMilestones.map((sub, subIndex) => (
                                            <div
                                                key={subIndex}
                                                className="border p-3 rounded mb-3 bg-light-subtle"
                                            >
                                                <h6 className="fw-bold mb-3">Sub Milestone {subIndex + 1}</h6>

                                                <div className="mb-2">
                                                    <label className="form-label">Title</label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        placeholder="Sub milestone title"
                                                        value={sub.title}
                                                        onChange={(e) =>
                                                            handleSubMilestoneChange(
                                                                mIndex,
                                                                subIndex,
                                                                "title",
                                                                e.target.value
                                                            )
                                                        }
                                                    />
                                                </div>

                                                <div className="mb-2">
                                                    <label className="form-label">Description</label>
                                                    <textarea
                                                        className="form-control"
                                                        placeholder="Describe this sub milestone"
                                                        rows="2"
                                                        value={sub.description}
                                                        onChange={(e) =>
                                                            handleSubMilestoneChange(
                                                                mIndex,
                                                                subIndex,
                                                                "description",
                                                                e.target.value
                                                            )
                                                        }
                                                    ></textarea>
                                                </div>

                                                <div className="mb-2">
                                                    <label className="form-label">Start Date</label>
                                                    <DatePicker
                                                        selected={sub.startDate}
                                                        onChange={(date) =>
                                                            handleSubMilestoneChange(
                                                                mIndex,
                                                                subIndex,
                                                                "startDate",
                                                                date
                                                            )
                                                        }
                                                        className="form-control"
                                                        placeholderText="Pick a date"
                                                        dateFormat="dd-MM-yyyy"
                                                    />
                                                </div>

                                                <div className="mb-2">
                                                    <label className="form-label">Status</label>
                                                    <select
                                                        className="form-select"
                                                        value={sub.status}
                                                        onChange={(e) =>
                                                            handleSubMilestoneChange(
                                                                mIndex,
                                                                subIndex,
                                                                "status",
                                                                e.target.value
                                                            )
                                                        }
                                                    >
                                                        <option value="Pending">Pending</option>
                                                        <option value="In Progress">In Progress</option>
                                                        <option value="Completed">Completed</option>
                                                    </select>
                                                </div>

                                                {/* Works */}
                                                {sub.works.map((work, workIndex) => (
                                                    <div key={workIndex} className="border p-3 mb-3 bg-light-subtle">
                                                        <h6 className="fw-bold mb-3">Work {workIndex + 1}</h6>

                                                        <div className="mb-2">
                                                            <label className="form-label">Work</label>
                                                            <input
                                                                type="text"
                                                                className="form-control"
                                                                placeholder="Work title"
                                                                value={work.work}
                                                                onChange={(e) =>
                                                                    handleWorkChange(
                                                                        mIndex,
                                                                        subIndex,
                                                                        workIndex,
                                                                        "work",
                                                                        e.target.value
                                                                    )
                                                                }
                                                            />
                                                        </div>

                                                        <div className="mb-2">
                                                            <label className="form-label">Description</label>
                                                            <textarea
                                                                className="form-control"
                                                                placeholder="Describe this work"
                                                                rows="2"
                                                                value={work.description}
                                                                onChange={(e) =>
                                                                    handleWorkChange(
                                                                        mIndex,
                                                                        subIndex,
                                                                        workIndex,
                                                                        "description",
                                                                        e.target.value
                                                                    )
                                                                }
                                                            ></textarea>
                                                        </div>

                                                        <div className="mb-2">
                                                            <label className="form-label">Start Date</label>
                                                            <DatePicker
                                                                selected={work.startDate}
                                                                onChange={(date) =>
                                                                    handleWorkChange(
                                                                        mIndex,
                                                                        subIndex,
                                                                        workIndex,
                                                                        "startDate",
                                                                        date
                                                                    )
                                                                }
                                                                className="form-control"
                                                                placeholderText="Pick a date"
                                                                dateFormat="dd-MM-yyyy"
                                                            />
                                                        </div>

                                                        <div className="mb-2">
                                                            <label className="form-label">Status</label>
                                                            <select
                                                                className="form-select"
                                                                value={work.status}
                                                                onChange={(e) =>
                                                                    handleWorkChange(
                                                                        mIndex,
                                                                        subIndex,
                                                                        workIndex,
                                                                        "status",
                                                                        e.target.value
                                                                    )
                                                                }
                                                            >
                                                                <option value="Pending">Pending</option>
                                                                <option value="In Progress">In Progress</option>
                                                                <option value="Completed">Completed</option>
                                                            </select>
                                                        </div>
                                                    </div>
                                                ))}

                                                {/* Add Work Button */}
                                                <div className="mb-4">
                                                    <button
                                                        type="button"
                                                        className="btn btn-outline-secondary btn-sm"
                                                        onClick={() => addWork(mIndex, subIndex)}
                                                    >
                                                        + Add Work
                                                    </button>
                                                </div>
                                            </div>
                                        ))}

                                        {/* Add Sub Milestone Button */}
                                        <div className="mb-4">
                                            <button
                                                type="button"
                                                className="btn btn-outline-secondary btn-sm"
                                                onClick={() => addSubMilestone(mIndex)}
                                            >
                                                + Add Sub Milestone
                                            </button>
                                        </div>

                                        {/* Milestone Description */}
                                        <div className="mb-4">
                                            <label className="form-label fw-semibold">Description</label>
                                            <textarea
                                                className="form-control"
                                                placeholder="Describe what needs to be accomplished"
                                                rows="3"
                                                value={milestone.description}
                                                onChange={(e) =>
                                                    handleMilestoneChange(mIndex, "description", e.target.value)
                                                }
                                            ></textarea>
                                            <small className="text-muted">Provide details about this milestone.</small>
                                        </div>

                                        {/* Start Date */}
                                        <div className="mb-4">
                                            <label className="form-label fw-semibold">Start Date</label>
                                            <DatePicker
                                                selected={milestone.startDate}
                                                onChange={(date) =>
                                                    handleMilestoneChange(mIndex, "startDate", date)
                                                }
                                                className="form-control"
                                                placeholderText="Pick a date"
                                                dateFormat="dd-MM-yyyy"
                                            />
                                            <small className="text-muted">Target start date for this milestone.</small>
                                        </div>

                                        {/* Status */}
                                        <div className="mb-4">
                                            <label className="form-label fw-semibold">Status</label>
                                            <select
                                                className="form-select"
                                                value={milestone.status}
                                                onChange={(e) =>
                                                    handleMilestoneChange(mIndex, "status", e.target.value)
                                                }
                                            >
                                                <option value="Pending">Pending</option>
                                                <option value="In Progress">In Progress</option>
                                                <option value="Completed">Completed</option>
                                            </select>
                                            <small className="text-muted">Current milestone status.</small>
                                        </div>
                                    </div>
                                ))}

                                {/* Add Milestone Button */}
                                <div className="mb-4">
                                    <button
                                        type="button"
                                        className="btn btn-outline-dark"
                                        onClick={addMilestone}
                                    >
                                        + Add Milestone
                                    </button>
                                </div>

                                {/* Footer Buttons */}
                                <div className="d-flex justify-content-end gap-2">
                                    <button
                                        type="button"
                                        className="btn btn-light border"
                                        data-bs-dismiss="modal"
                                    >
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn btn-dark">
                                        Create Milestone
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

export default ProjectMilestonePopup;
