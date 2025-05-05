import React, { useState, useEffect, useRef } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const AddLocalPurchesModal = () => {
    const [formData, setFormData] = useState({
        purchaseDate: '',
        projectName: '',
        itemName: '',
        quantity: '',
        unitRate: '',
        totalAmount: '',
        supplierName: '',
    });
    const [formErrors, setFormErrors] = useState({});
    const modalRef = useRef(null);

    // Predefined options for dropdowns
    const projectOptions = ['Project Alpha', 'Project Beta', 'Project Gamma'];
    const itemOptions = ['Cement Bag', 'Steel Rod', 'Bricks'];

    // Initialize Bootstrap modal
    useEffect(() => {
        let mounted = true;

        import('bootstrap/dist/js/bootstrap.bundle.min.js')
            .then((bootstrap) => {
                if (mounted) {
                    const modalElement = document.getElementById('add_local_purchase');
                    if (modalElement && !modalRef.current) {
                        modalRef.current = new bootstrap.Modal(modalElement, {
                            backdrop: 'static',
                            keyboard: false,
                        });
                    }
                }
            })
            .catch((err) => {
                console.error('Failed to load Bootstrap JS:', err);
            });

        return () => {
            mounted = false;
            if (modalRef.current) {
                modalRef.current.dispose();
                modalRef.current = null;
            }
        };
    }, []);

    const handleInputChange = (field, value) => {
        const updatedFormData = { ...formData, [field]: value };

        // Calculate totalAmount when quantity or unitRate changes
        if (field === 'quantity' || field === 'unitRate') {
            const quantity = parseFloat(updatedFormData.quantity) || 0;
            const unitRate = parseFloat(updatedFormData.unitRate) || 0;
            updatedFormData.totalAmount = (quantity * unitRate).toFixed(2);
        }

        setFormData(updatedFormData);
        if (formErrors[field]) {
            setFormErrors({ ...formErrors, [field]: null });
        }
    };

    const validateForm = () => {
        const errors = {};
        if (!formData.purchaseDate) errors.purchaseDate = 'Please select a purchase date';
        if (!formData.projectName) errors.projectName = 'Please select a project';
        if (!formData.itemName) errors.itemName = 'Please select an item';
        if (!formData.quantity || parseFloat(formData.quantity) <= 0) {
            errors.quantity = 'Please enter a valid quantity greater than 0';
        }
        if (!formData.unitRate || parseFloat(formData.unitRate) <= 0) {
            errors.unitRate = 'Please enter a valid unit rate greater than 0';
        }
        if (!formData.supplierName) errors.supplierName = 'Please enter a supplier name';
        return errors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Submitting form:', formData); // Debug log
        const errors = validateForm();
        if (Object.keys(errors).length > 0) {
            setFormErrors(errors);
            return;
        }

        // Simulate adding the purchase (replace with actual logic, e.g., API call)
        alert('Purchase added successfully!'); // Replace with Bootstrap toast if needed
        handleCancel(); // Close modal
    };

    const handleCancel = () => {
        setFormData({
            purchaseDate: '',
            projectName: '',
            itemName: '',
            quantity: '',
            unitRate: '',
            totalAmount: '',
            supplierName: '',
        });
        setFormErrors({});
        if (modalRef.current) {
            modalRef.current.hide();
        }
        const backdrop = document.querySelector('.modal-backdrop');
        if (backdrop) backdrop.remove();

        document.body.classList.remove('modal-open');
        document.body.style.overflow = 'auto';
    };

    return (
        <div
            id="add_local_purchase"
            className="modal fade"
            tabIndex="-1"
            aria-labelledby="addLocalPurchaseLabel"
            aria-hidden="true"
        >
            <style>
                {`
          .modal-content {
            border-radius: 10px;
          }
          .modal-header {
            background: orange;
            color: white;
            border-top-left-radius: 10px;
            border-top-right-radius: 10px;
            padding: 1rem 1.5rem;
          }
          .modal-body {
            padding: 2rem;
          }
          .form-group {
            margin-bottom: 1.5rem;
          }
          .form-control,
          .form-select {
            font-size: 0.95rem;
            border-radius: 6px;
          }
          .form-label {
            font-weight: 500;
            color: #333;
            margin-bottom: 0.5rem;
          }
          .form-row {
            display: flex;
            gap: 1rem;
            margin-bottom: 1rem;
          }
          .form-row .form-group {
            flex: 1;
          }
          .error-text {
            color: #dc3545;
            font-size: 0.85rem;
            margin-top: 0.25rem;
          }
        `}
            </style>
            <div className="modal-dialog modal-dialog-centered modal-lg">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title" id="addLocalPurchaseLabel">
                            Add Local Purchase
                        </h5>
                        <button
                            type="button"
                            className="btn-close"
                            onClick={handleCancel}
                            aria-label="Close"
                        ></button>
                    </div>
                    <div className="modal-body">
                        <form onSubmit={handleSubmit}>
                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label">
                                        Purchase Date <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="date"
                                        className="form-control"
                                        value={formData.purchaseDate}
                                        onChange={(e) => handleInputChange('purchaseDate', e.target.value)}
                                    />
                                    {formErrors.purchaseDate && (
                                        <div className="error-text">{formErrors.purchaseDate}</div>
                                    )}
                                </div>
                                <div className="form-group">
                                    <label className="form-label">
                                        Project Name <span className="text-danger">*</span>
                                    </label>
                                    <select
                                        className="form-select"
                                        value={formData.projectName}
                                        onChange={(e) => handleInputChange('projectName', e.target.value)}
                                    >
                                        <option value="">Select Project</option>
                                        {projectOptions.map((project) => (
                                            <option key={project} value={project}>
                                                {project}
                                            </option>
                                        ))}
                                    </select>
                                    {formErrors.projectName && (
                                        <div className="error-text">{formErrors.projectName}</div>
                                    )}
                                </div>
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label">
                                        Item Name <span className="text-danger">*</span>
                                    </label>
                                    <select
                                        className="form-select"
                                        value={formData.itemName}
                                        onChange={(e) => handleInputChange('itemName', e.target.value)}
                                    >
                                        <option value="">Select Item</option>
                                        {itemOptions.map((item) => (
                                            <option key={item} value={item}>
                                                {item}
                                            </option>
                                        ))}
                                    </select>
                                    {formErrors.itemName && (
                                        <div className="error-text">{formErrors.itemName}</div>
                                    )}
                                </div>
                                <div className="form-group">
                                    <label className="form-label">
                                        Supplier Name <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={formData.supplierName}
                                        onChange={(e) => handleInputChange('supplierName', e.target.value)}
                                    />
                                    {formErrors.supplierName && (
                                        <div className="error-text">{formErrors.supplierName}</div>
                                    )}
                                </div>
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label">
                                        Quantity <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        value={formData.quantity}
                                        onChange={(e) => handleInputChange('quantity', e.target.value)}
                                        min="0"
                                        step="0.01"
                                    />
                                    {formErrors.quantity && (
                                        <div className="error-text">{formErrors.quantity}</div>
                                    )}
                                </div>
                                <div className="form-group">
                                    <label className="form-label">
                                        Unit Rate <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        value={formData.unitRate}
                                        onChange={(e) => handleInputChange('unitRate', e.target.value)}
                                        min="0"
                                        step="0.01"
                                    />
                                    {formErrors.unitRate && (
                                        <div className="error-text">{formErrors.unitRate}</div>
                                    )}
                                </div>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Total Amount</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={formData.totalAmount}
                                    disabled
                                />
                            </div>
                            <div className="d-flex justify-content-end">
                                <button
                                    type="button"
                                    className="btn btn-light me-2"
                                    onClick={handleCancel}
                                >
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary">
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

export default AddLocalPurchesModal;