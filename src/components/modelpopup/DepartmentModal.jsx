import axios from "axios";
import React, { useEffect, useState } from "react";

const DepartmentModal = ({refreshDepartment,selectedDepartment,setSelectedDepartment}) => {
  const[departmentName,setdepartmentName] = useState("")

  useEffect(() => {
    if (selectedDepartment) {
      setdepartmentName(selectedDepartment.department || "");
    }
  }, [selectedDepartment]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        `${process.env.VITE_API_URL}/employees/departments/`,
        {
          department_name: departmentName,

        }
      );

      if (response?.data) {
        // Reset input fields
        refreshDepartment()
        setdepartmentName("");

      }
    } catch (error) {
      console.log(error);
    }
  };



  const handleEditSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.put(
        `${process.env.VITE_API_URL}/employees/departments/${selectedDepartment.id}/`,
        {
          department_name: departmentName,
        }
      );

      if (response?.data) {
        // Update the selectedHoliday state
        setSelectedDepartment({
          ...selectedDepartment,
          department_name: departmentName,
        });

        // Reset input fields and refresh department list
        refreshDepartment();
        setdepartmentName("");
      setSelectedDepartment(null);

      }
    } catch (error) {
      console.log(error);
    }
  };


  return (
    <>
      {/* Add Department Modal */}
      <div
        id="add_department"
        className="modal custom-modal fade"
        role="dialog"
      >
        <div className="modal-dialog modal-dialog-centered" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Add Department</h5>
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
              <form onSubmit={handleSubmit}>
                <div className="input-block mb-3">
                  <label className="col-form-label">
                    Department Name <span className="text-danger">*</span>
                  </label>
                  <input className="form-control" type="text"  value={departmentName}
                      onChange={(e)=>{setdepartmentName(e.target.value)}}/>
                </div>
                <div className="submit-section">
                  <button
                    className="btn btn-primary submit-btn"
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
      {/* /Add Department Modal */}
      {/* Edit Department Modal */}
      <div
        id="edit_department"
        className="modal custom-modal fade"
        role="dialog"
      >
        <div className="modal-dialog modal-dialog-centered" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Edit Department</h5>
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
              <form onSubmit={handleEditSubmit}>
                <div className="input-block mb-3">
                  <label className="col-form-label">
                    Department Name <span className="text-danger">*</span>
                  </label>
                  <input
                    className="form-control"

                    type="text"
                    value={departmentName}
                    onChange={(e) => setdepartmentName(e.target.value)}
                  />
                </div>
                <div className="submit-section">
                  <button
                    className="btn btn-primary submit-btn"
                    data-bs-dismiss="modal"
                    aria-label="Close"
                    type="submit"
                    >
                    Save
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      {/* /Edit Department Modal */}
    </>
  );
};

export default DepartmentModal;
