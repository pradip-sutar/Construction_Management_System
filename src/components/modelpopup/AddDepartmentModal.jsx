import React from "react";

const AddDepartmentModal = () => {


  return (
    <>
      <div id="add_department" className="modal custom-modal fade" role="dialog">
        <div
          className="modal-dialog modal-dialog-centered modal-lg"
          role="document"
        >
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
              <form action="company">
                {/* --- Basic Company Info --- */}
                <div className="row">
                  <div className="col-sm-6">
                    <div className="input-block mb-3">
                      <label className="col-form-label fw-bold">Department Name</label>
                      <input className="form-control" type="text" required />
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

export default AddDepartmentModal;
