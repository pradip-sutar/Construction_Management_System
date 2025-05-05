import React, { useState, useEffect } from "react";

const AddItemMasterModal = () => {
  const [formData, setFormData] = useState({
    itemName: "",
    category: "",
    subCategory: "",
    uom: "Kg",
    hsnCode: "",
    gstPercentage: 0,
  });

  const [errors, setErrors] = useState({});

  const categories = ["Raw Materials", "Finished Goods", "Packaging", "Consumables"];
  const subCategories = {
    "Raw Materials": ["Chemicals", "Metals", "Fabrics", "Electronics"],
    "Finished Goods": ["Appliances", "Furniture", "Apparel"],
    "Packaging": ["Boxes", "Bags", "Wraps", "Labels"],
    "Consumables": ["Office Supplies", "Cleaning Materials"]
  };
  const uoms = ["Kg", "Bag", "Piece", "Liter", "Meter", "Box", "Dozen"];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  useEffect(() => {
    if (formData.category) {
      setFormData(prev => ({ ...prev, subCategory: "" }));
    }
  }, [formData.category]);

  useEffect(() => {
    if (formData.itemName && !formData.itemCode) {
      const code = formData.itemName
        .split(" ")
        .map(word => word[0])
        .join("")
        .toUpperCase() +
        Date.now().toString().slice(-4);
      setFormData(prev => ({ ...prev, itemCode: code }));
    }
  }, [formData.itemName]);

  const validate = () => {
    const newErrors = {};
    if (!formData.itemName.trim()) newErrors.itemName = "Item name is required";
    if (!formData.category) newErrors.category = "Category is required";
    if (!formData.subCategory) newErrors.subCategory = "Sub-category is required";
    if (formData.minStockLevel < 0) newErrors.minStockLevel = "Cannot be negative";
    if (formData.maxStockLevel <= formData.minStockLevel) {
      newErrors.maxStockLevel = "Must be greater than min stock level";
    }
    if (formData.reorderLevel < formData.minStockLevel) {
      newErrors.reorderLevel = "Must be at least the min stock level";
    }
    if (formData.standardRate < 0) newErrors.standardRate = "Cannot be negative";
    if (!formData.hsnCode.trim()) newErrors.hsnCode = "HSN code is required";
    if (formData.gstPercentage < 0 || formData.gstPercentage > 100) {
      newErrors.gstPercentage = "Must be between 0-100";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log("Submitting data:", formData);
      alert("Item saved successfully!");
      setFormData({
        itemName: "",
        category: "",
        subCategory: "",
        uom: "Kg",
        hsnCode: "",
        gstPercentage: 0,
      });
    } else {
      alert("Please fix the errors in the form.");
    }
  };

  return (
    <div id="add_item" className="modal fade custom-modal" role="dialog">
      <div className="modal-dialog modal-xl modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Add Item Master</h5>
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
              <div className="row g-3">
                {/* Item Name */}
                <div className="col-md-6">
                  <label className="form-label fw-bold">Item Name</label>
                  <input
                    type="text"
                    name="itemName"
                    value={formData.itemName}
                    onChange={handleChange}
                    className={`form-control ${errors.itemName ? "is-invalid" : ""}`}
                  />
                  {errors.itemName && <div className="invalid-feedback">{errors.itemName}</div>}
                </div>

                {/* Category */}
                <div className="col-md-6">
                  <label className="form-label fw-bold">Category</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className={`form-select ${errors.category ? "is-invalid" : ""}`}
                  >
                    <option value="">Select Category</option>
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                  {errors.category && <div className="invalid-feedback">{errors.category}</div>}
                </div>

                {/* Subcategory */}
                <div className="col-md-6">
                  <label className="form-label fw-bold">Sub-category</label>
                  <select
                    name="subCategory"
                    value={formData.subCategory}
                    onChange={handleChange}
                    className={`form-select ${errors.subCategory ? "is-invalid" : ""}`}
                    disabled={!formData.category}
                  >
                    <option value="">Select Sub-category</option>
                    {formData.category &&
                      subCategories[formData.category]?.map(sub => (
                        <option key={sub} value={sub}>{sub}</option>
                      ))}
                  </select>
                  {errors.subCategory && <div className="invalid-feedback">{errors.subCategory}</div>}
                </div>

                {/* UOM */}
                <div className="col-md-6">
                  <label className="form-label fw-bold">Unit of Measurement</label>
                  <select
                    name="uom"
                    value={formData.uom}
                    onChange={handleChange}
                    className="form-select"
                  >
                    {uoms.map(u => <option key={u} value={u}>{u}</option>)}
                  </select>
                </div>

                {/* HSN Code */}
                <div className="col-md-6">
                  <label className="form-label fw-bold">HSN Code</label>
                  <input
                    type="text"
                    name="hsnCode"
                    value={formData.hsnCode}
                    onChange={handleChange}
                    className={`form-control ${errors.hsnCode ? "is-invalid" : ""}`}
                  />
                  {errors.hsnCode && <div className="invalid-feedback">{errors.hsnCode}</div>}
                </div>

                {/* GST % */}
                <div className="col-md-6">
                  <label className="form-label fw-bold">GST Percentage</label>
                  <input
                    type="number"
                    name="gstPercentage"
                    value={formData.gstPercentage}
                    onChange={handleChange}
                    className={`form-control ${errors.gstPercentage ? "is-invalid" : ""}`}
                  />
                  {errors.gstPercentage && <div className="invalid-feedback">{errors.gstPercentage}</div>}
                </div>

              </div>

              <div className="text-center mt-4">
                <button type="submit" className="btn btn-primary px-4 me-2" data-bs-dismiss="modal">
                  Save
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => window.location.reload()}
                >
                  Reset
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddItemMasterModal;
