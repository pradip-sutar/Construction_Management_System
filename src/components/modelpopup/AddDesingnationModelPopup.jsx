import axios from "axios";
import React, { useEffect, useState } from "react";
import Select from "react-select";

const AddDesingnationModelPopup = ({
  refreshDesignation,
  selectedDesignation,
  setSelectedDesignation,
}) => {
  const [departments, setDepartments] = useState([]);
  const [designationName, setDesignationName] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState(null);

  useEffect(() => {
    if (selectedDesignation) {
      setDesignationName(selectedDesignation.designation || "");
    }
  }, [selectedDesignation]);

  const getAllDepartments = async () => {
    try {
      const response = await axios.get(
        `${process.env.VITE_API_URL}/employees/departments/`
      );
      if (response?.data) {
        setDepartments(
          response.data.map((dept) => ({
            value: dept.department_id,
            label: dept.department_name,
          }))
        );
      } else {
        setDepartments([]);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAllDepartments();
  }, []);

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    /* if (!designationName || !selectedDepartment) {
      alert("Please fill out all required fields.");
      return;
    } */
    if (!designationName) {
      alert("Please fill out all required fields.");
      return;
    }

    try {
      const response = await axios.post(
        `${process.env.VITE_API_URL}/employees/designations/`,
        {
          designation_name: designationName,
          //department_id: selectedDepartment.value,
        }
      );

      if (response.status === 201) {
        alert("Designation created successfully!");
        // Clear form fields or perform any additional actions after successful submission
        setDesignationName("");
        setSelectedDepartment(null);
        refreshDesignation();
      }
    } catch (error) {
      console.error("Error creating designation:", error);
      alert("There was an error creating the designation.");
    }
  };


  const handleEditSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.put(
        `${process.env.VITE_API_URL}/employees/designations/${selectedDesignation.id}/`,
        {
          designation_name: designationName,
        }
      );

      if (response?.data) {
        // Update the selectedHoliday state
        setSelectedDesignation({
          ...selectedDesignation,
          designation_name: designationName,
        });

        // Reset input fields and refresh department list
        refreshDesignation();
        setDesignationName("");
      setSelectedDesignation(null);

      }
    } catch (error) {
      console.log(error);
    }
  };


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
      <div
        id="add_designation"
        className="modal custom-modal fade"
        role="dialog"
      >
        <div className="modal-dialog modal-dialog-centered" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Add Designation</h5>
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
                    Designation Name <span className="text-danger">*</span>
                  </label>
                  <input
                    className="form-control"
                    type="text"
                    value={designationName}
                    onChange={(e) => setDesignationName(e.target.value)}
                  />
                </div>
                <div className="input-block mb-3">
                  <label className="col-form-label">
                    Department <span className="text-danger">*</span>
                  </label>

                  <Select
                    options={departments}
                    placeholder="Select Department"
                    styles={customStyles}
                    onChange={(option) => setSelectedDepartment(option)}
                  />
                </div>
                <div className="submit-section">
                  <button
                    className="btn btn-primary submit-btn"
                    data-bs-dismiss="modal"
                    aria-label="Close"
                  >
                    Submit
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <div
        id="edit_designation"
        className="modal custom-modal fade"
        role="dialog"
      >
        <div className="modal-dialog modal-dialog-centered" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Edit Designation</h5>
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
                    Designation Name <span className="text-danger">*</span>
                  </label>
                  <input
                    className="form-control"
                    type="text"
                    value={designationName}
                    onChange={(e) => setDesignationName(e.target.value)}
                  />
                </div>
                <div className="input-block mb-3">
                  <label className="col-form-label">
                    Department <span className="text-danger">*</span>
                  </label>

                  <Select
                    options={departments}
                    placeholder="Select Department"
                    styles={customStyles}
                  />
                </div>
                <div className="submit-section">
                  <button
                    className="btn btn-primary submit-btn"
                    data-bs-dismiss="modal"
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

export default AddDesingnationModelPopup;
