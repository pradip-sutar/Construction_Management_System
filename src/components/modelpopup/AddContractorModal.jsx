import React from "react";

const AddContractorModal = () => {
  return (
    <div id="add_contractor" className="modal custom-modal fade" role="dialog">
      <div className="modal-dialog modal-dialog-centered modal-dialog" role="document">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Add Contractor Master</h5>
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
              <div className="row">
                <div className="col-12 mb-2">
                  <label className="form-label fw-bold">Contractor Name</label>
                  <input type="text" className="form-control" required />
                </div>

                <div className="col-12 mb-2">
                  <label className="form-label fw-bold">Contact Person</label>
                  <input type="text" className="form-control" required />
                </div>

                <div className="col-12 mb-2">
                  <label className="form-label fw-bold">Scope of Work</label>
                  <textarea className="form-control" rows="2" required></textarea>
                </div>

                <div className="col-6 mb-2">
                  <label className="form-label fw-bold">Phone</label>
                  <input type="number" className="form-control" required />
                </div>

                <div className="col-6 mb-2">
                  <label className="form-label fw-bold">Email</label>
                  <input type="email" className="form-control" required />
                </div>

                <div className="col-12 mb-2">
                  <label className="form-label fw-bold">Bank Details</label>
                  <textarea className="form-control" rows="2"></textarea>
                </div>
              </div>

              <div className="submit-section text-center mt-4">
                <button
                  type="submit"
                  className="btn btn-primary submit-btn px-5"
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
  );
};

export default AddContractorModal;
