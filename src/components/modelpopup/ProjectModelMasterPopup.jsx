import React, { useState } from "react";
import DatePicker from "react-datepicker";
import Select from "react-select";

const ProjectModelPopup = () => {
  const [selectedDate1, setSelectedDate1] = useState(null);
  const [selectedDate2, setSelectedDate2] = useState(null);


  const handleDateChange1 = (date) => {
    setSelectedDate1(date);
  };
  const handleDateChange2 = (date) => {
    setSelectedDate2(date);
  };


  const status = [
    { value: 1, label: "High" },
    { value: 2, label: "Medium" },
    { value: 3, label: "Low" },
  ];

  const teamOptions = [
    { value: "Jeffery Lalor", label: "Jeffery Lalor" },
    { value: "John Doe", label: "John Doe" },
    { value: "Richard Miles", label: "Richard Miles" },
    { value: "John Smith", label: "John Smith" },
    { value: "Mike Litorus", label: "Mike Litorus" },
  ];

  const customStyles = {
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isFocused ? "#ff9b44" : "#fff",
      color: state.isFocused ? "#fff" : "#000",
      "&:hover": {
        backgroundColor: "#ff9b44",
      },
    }),
  };

  return (
    <>
      <div id="create_project" className="modal custom-modal fade" role="dialog">
        <div className="modal-dialog modal-dialog-centered modal-lg" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title"> Project</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
                <span aria-hidden="true">×</span>
              </button>
            </div>
            <div className="modal-body">
              <form>
                <div className="row">
                  <div className="col-sm-6">
                    <div className="input-block mb-3">
                      <label className="col-form-label">Project Name</label>
                      <input className="form-control" type="text" />
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="input-block mb-3">
                      <label className="col-form-label">Project Type</label>
                      <input className="form-control" type="text" />
                    </div>
                  </div>
                </div>
                <div className="row">
                  <h5 className="text-dark"> Project Location </h5>
                  <div className="col-sm-6">
                    <div className="input-block mb-3">
                      <label className="col-form-label">Area</label>
                      <input className="form-control" type="text" />
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="input-block mb-3">
                      <label className="col-form-label">Layout</label>
                      <input className="form-control" type="text" />
                    </div>
                  </div>

                  <div className="col-sm-6">
                    <div className="input-block mb-3">
                      <label className="col-form-label">Architect</label>
                      <input className="form-control" type="text" />
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="input-block mb-3">
                      <label className="col-form-label">Owner</label>
                      <input className="form-control" type="text" />
                    </div>
                  </div>
                </div>

                <div className="row">
                  <div className="col-sm-6">
                    <div className="input-block mb-3">
                      <label className="col-form-label">Start Date</label>
                      <div className="cal-icon">
                        <DatePicker
                          selected={selectedDate1}
                          onChange={handleDateChange1}
                          className="form-control datetimepicker"
                          type="date"
                          dateFormat="dd-MM-yyyy"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="input-block mb-3">
                      <label className="col-form-label">End Date</label>
                      <div className="cal-icon">
                        <DatePicker
                          selected={selectedDate2}
                          onChange={handleDateChange2}
                          className="form-control datetimepicker"
                          type="date"
                          dateFormat="dd-MM-yyyy"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="row">
                  <div className="col-sm-6">
                    <div className="input-block mb-3">
                      <label className="col-form-label">Price</label>
                      <input className="form-control" type="number" />
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="input-block mb-3">
                      <label className="col-form-label">Priority</label>
                      <Select options={status} placeholder="Select" styles={customStyles} />
                    </div>
                  </div>
                </div>

                <div className="row">
                  <div className="col-sm-6">
                    <div className="input-block mb-3">
                      <label className="col-form-label">Add Site Incharge</label>
                      <Select
                        options={teamOptions}
                        isMulti
                        placeholder="Select Incharges"
                        styles={customStyles}
                      />
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="input-block mb-3">
                      <label className="col-form-label">Add Team</label>
                      <Select
                        options={teamOptions}
                        isMulti
                        placeholder="Select Team Members"
                        styles={customStyles}
                      />
                    </div>
                  </div>
                </div>

                <div className="input-block mb-3">
                  <label className="col-form-label">Description</label>
                  <textarea className="form-control" rows="4" placeholder="Enter description here..." />
                </div>

                <div className="input-block mb-3 ">
                  <label className="col-form-label d-block">Upload Files</label>
                  <div className="d-flex  align-items-center flex-wrap ">
                    <div className="col-sm-6 p-2">
                      <input className="form-control" type="file" />
                    </div>
                    <div className="col-sm-6 p-2">
                      <input className="form-control" type="file" />
                    </div>
                    <div className="col-sm-6 p-2">
                      <input className="form-control" type="file" />
                    </div>
                    <div className="col-sm-6 p-2">
                      <input className="form-control" type="file" />
                    </div>
                  </div>
                </div>


                <div className="submit-section">
                  <button
                    className="btn btn-primary submit-btn"
                    data-bs-dismiss="modal"
                    aria-label="Close"
                    type="reset"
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

export default ProjectModelPopup;
