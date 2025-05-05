import React from "react";

const AddCompanyModal = () => {


  return (
    <>
      <div id="add_company" className="modal custom-modal fade" role="dialog">
        <div
          className="modal-dialog modal-dialog-centered modal-lg"
          role="document"
        >
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Add Company</h5>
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
                      <label className="col-form-label fw-bold">Company Name</label>
                      <input className="form-control" type="text" required />
                    </div>
                  </div>

                  <div className="col-sm-6">
                    <div className="input-block mb-3">
                      <label className="col-form-label fw-bold">Company ID</label>
                      <input className="form-control" type="text" required />
                    </div>
                  </div>
                </div>

                <div className="row">
                  <div className="col-sm-6">
                    <div className="input-block mb-3">
                      <label className="col-form-label fw-bold">Incorporation Number</label>
                      <input className="form-control" type="text" required />
                    </div>
                  </div>

                  <div className="col-sm-6">
                    <div className="input-block mb-3">
                      <label className="col-form-label fw-bold">Incorporation Date</label>
                      <input className="form-control" type="date" required />
                    </div>
                  </div>
                </div>

                {/* --- Legal and Tax Details --- */}
                <div className="row">
                  <div className="col-sm-6">
                    <div className="input-block mb-3">
                      <label className="col-form-label fw-bold">PAN Details</label>
                      <input className="form-control" type="text" />
                    </div>
                  </div>

                  <div className="col-sm-6">
                    <div className="input-block mb-3">
                      <label className="col-form-label fw-bold">Tax Certificate Details</label>
                      <input className="form-control" type="text" />
                    </div>
                  </div>
                </div>

                {/* --- Contact Information --- */}
                <h5 className="text-primary mt-4">Contact Information</h5>
                <div className="row">
                  <div className="col-sm-6">
                    <div className="input-block mb-3">
                      <label className="col-form-label"> Address</label>
                      <input className="form-control" type="text" required />
                    </div>
                    <div className="input-block mb-3">
                      <label className="col-form-label">Whatsapp Number</label>
                      <input className="form-control" type="number" required />
                    </div>
                    <div className="input-block mb-3">
                      <label className="col-form-label">Country</label>
                      <input className="form-control" type="text" required />
                    </div>
                    
                    <div className="input-block mb-3">
                      <label className="col-form-label">City</label>
                      <input className="form-control" type="text" required />
                    </div>
                   
                   
                  </div>

                  <div className="col-sm-6">
                    
                  <div className="input-block mb-3">
                      <label className="col-form-label"> Email</label>
                      <input className="form-control" type="email" required />
                    </div>
                    <div className="input-block mb-3">
                      <label className="col-form-label">Phone Number</label>
                      <input className="form-control" type="number" required />
                    </div>
                    <div className="input-block mb-3">
                      <label className="col-form-label">State</label>
                      <input className="form-control" type="text" required />
                    </div>
                    <div className="input-block mb-3">
                      <label className="col-form-label">Postal Code</label>
                      <input className="form-control" type="text" />
                    </div>
                    
                   
                  </div>
                </div>

                {/* --- Company Details --- */}
                <h5 className="text-primary mt-4">Other Information</h5>
                <div className="row">
                  <div className="col-sm-12">
                    <div className="input-block mb-3">
                      <label className="col-form-label">Company Description</label>
                      <textarea className="form-control" rows="3"></textarea>
                    </div>
                    <div className="input-block mb-3">
                      <label className="col-form-label">Upload Company Logo</label>
                      <input className="form-control" type="file" />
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

export default AddCompanyModal;
