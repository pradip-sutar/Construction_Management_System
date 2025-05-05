import React, { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumbs from "../../../components/Breadcrumbs";
import SearchBox from "../../../components/SearchBox";
import AddSupplierModal from "../../../components/modelpopup/AddSupplierModal";
import { Button, Modal } from "react-bootstrap";

const SupplierMasterList = () => {
    const [suppliers, setSuppliers] = useState([
        {
            id: 1,
            name: "ABC Traders",
            contactPerson: "John Doe",
            address: "123 Market Street, City",
            phone: "9876543210",
            email: "abc@traders.com",
            gstNumber: "22AAAAA0000A1Z5",
            panNumber: "AAAAA0000A",
            paymentTerms: "Net 30 days",
            bankDetails: "Bank of India, A/C: 1234567890, IFSC: BKID0001234",
        },
    ]);
    const [filteredData, setFilteredData] = useState(null);
    const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
    const [isEditModalVisible, setIsEditModalVisible] = useState(false);
    const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);
    const [editRecord, setEditRecord] = useState(null);
    const [deleteId, setDeleteId] = useState(null);
    const [filterName, setFilterName] = useState("");
    const [filterContactPerson, setFilterContactPerson] = useState("");
    const [filterEmail, setFilterEmail] = useState("");
    const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

    const handleEdit = (record) => {
        setEditRecord(record);
        setIsEditModalVisible(true);
    };

    const handleEditSubmit = (e) => {
        e.preventDefault();
        const updatedData = suppliers.map((item) =>
            item.id === editRecord.id ? { ...editRecord } : item
        );
        setSuppliers(updatedData);
        if (filteredData) {
            const updatedFiltered = filteredData.map((item) =>
                item.id === editRecord.id ? { ...editRecord } : item
            );
            setFilteredData(updatedFiltered);
        }
        setIsEditModalVisible(false);
        setEditRecord(null);
    };

    const handleDelete = (id) => {
        setDeleteId(id);
        setIsDeleteModalVisible(true);
    };

    const confirmDelete = () => {
        const updatedData = suppliers.filter((item) => item.id !== deleteId);
        setSuppliers(updatedData);
        if (filteredData) {
            const updatedFiltered = filteredData.filter((item) => item.id !== deleteId);
            setFilteredData(updatedFiltered);
        }
        setIsDeleteModalVisible(false);
        setDeleteId(null);
    };

    const showFilterModal = () => {
        setIsFilterModalVisible(true);
    };

    const handleFilterSubmit = (e) => {
        e.preventDefault();
        const filtered = suppliers.filter((item) => {
            const nameMatch = filterName
                ? item.name.toLowerCase().includes(filterName.toLowerCase())
                : true;
            const contactPersonMatch = filterContactPerson
                ? item.contactPerson.toLowerCase().includes(filterContactPerson.toLowerCase())
                : true;
            const emailMatch = filterEmail
                ? item.email.toLowerCase().includes(filterEmail.toLowerCase())
                : true;
            return nameMatch && contactPersonMatch && emailMatch;
        });
        setFilteredData(filtered);
        setIsFilterModalVisible(false);
    };

    const handleFilterCancel = () => {
        setIsFilterModalVisible(false);
    };

    const handleResetFilters = () => {
        setFilterName("");
        setFilterContactPerson("");
        setFilterEmail("");
        setFilteredData(null);
        setIsFilterModalVisible(false);
    };

    const requestSort = (key) => {
        let direction = "asc";
        if (sortConfig.key === key && sortConfig.direction === "asc") {
            direction = "desc";
        }
        setSortConfig({ key, direction });
    };

    const sortedData = () => {
        const sorted = filteredData || suppliers;
        if (!sortConfig.key) return sorted;
        return [...sorted].sort((a, b) => {
            const aValue = a[sortConfig.key];
            const bValue = b[sortConfig.key];
            if (typeof aValue === "string") {
                return sortConfig.direction === "asc"
                    ? aValue.localeCompare(bValue)
                    : bValue.localeCompare(aValue);
            }
            return sortConfig.direction === "asc" ? aValue - bValue : bValue - aValue;
        });
    };

    return (
        <div className="page-wrapper mt-2">
            <style>
                {`
          .content.container-fluid {
            max-width: 1300px;
            margin: 0 auto;
            padding: 0 15px;
          }
          .table-responsive {
            background: #ffffff;
            border-radius: 12px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
            padding: 1.5rem;
            transition: all 0.3s ease;
          }
          .table-scroll-container {
            max-height: 500px;
            max-width: 100%;
            overflow-x: auto;
            overflow-y: auto;
            position: relative;
          }
          .table {
            width: 100%;
            border-collapse: separate;
            border-spacing: 0;
            border-radius: 10px;
            overflow: hidden;
          }
          .table thead th {
            background: #007bff;
            color: #ffffff;
            font-weight: 600;
            text-transform: uppercase;
            font-size: 0.9rem;
            padding: 12px 16px;
            border-bottom: 2px solid #0056b3;
            position: sticky;
            top: 0;
            z-index: 1;
            cursor: pointer;
          }
          .table tbody td {
            padding: 14px 16px;
            font-size: 0.95rem;
            color: #333;
            transition: background 0.2s ease;
            border-bottom: 1px solid #e9ecef;
          }
          .table tbody tr:hover td {
            background: #e6f3ff;
          }
          .action-icon {
            font-size: 1rem;
            transition: transform 0.2s ease;
            padding: 6px;
            border-radius: 4px;
          }
          .action-icon:hover {
            transform: scale(1.1);
          }
          .filter-btn {
            background: #28a745;
            border: none;
            color: white;
            padding: 8px 16px;
            border-radius: 6px;
            font-size: 0.9rem;
            transition: background 0.3s ease;
          }
          .filter-btn:hover {
            background: #218838;
          }
          .modal-content {
            border-radius: 10px;
          }
          .modal-header {
            background: #007bff;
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
          .form-control, .form-select {
            font-size: 0.95rem;
            border-radius: 6px;
          }
          .form-label {
            font-weight: 500;
            color: #333;
            margin-bottom: 0.5rem;
          }
          .table-scroll-container::-webkit-scrollbar {
            width: 10px;
            height: 10px;
          }
          .table-scroll-container::-webkit-scrollbar-track {
            background: #f1f1f1;
            border-radius: 5px;
          }
          .table-scroll-container::-webkit-scrollbar-thumb {
            background: #888;
            border-radius: 5px;
          }
          .table-scroll-container::-webkit-scrollbar-thumb:hover {
            background: #555;
          }
          .dropdown-menu {
            min-width: 120px;
            border-radius: 6px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          }
          .dropdown-item {
            font-size: 0.9rem;
            padding: 8px 16px;
            display: flex;
            align-items: center;
          }
          .dropdown-item i {
            margin-right: 8px;
          }
          .dropdown-item:hover {
            background-color: #e6f3ff;
          }
        `}
            </style>
            <div className="content container-fluid">
                <Breadcrumbs
                    maintitle="Supplier Master"
                    title="Dashboard"
                    subtitle="Supplier Master"
                    modal="#add_supplier"
                    name="Add Supplier"
                />

                <div className="row mb-3">
                    <div className="d-flex justify-content-between">
                        <SearchBox />
                        <button
                            className="filter-btn"
                            onClick={showFilterModal}
                        >
                            <i className="fa fa-filter mr-1" /> Filter
                        </button>
                    </div>
                </div>

                <div className="row">
                    <div className="col-md-12">
                        <div className="table-responsive rounded">
                            <div className="container-fluid">
                                <div className="table-scroll-container">
                                    <table className="table table-striped">
                                        <thead>
                                            <tr>
                                                <th onClick={() => requestSort("id")}>Supplier ID</th>
                                                <th onClick={() => requestSort("name")}>Supplier Name</th>
                                                <th onClick={() => requestSort("contactPerson")}>Contact Person</th>
                                                <th onClick={() => requestSort("address")}>Address</th>
                                                <th onClick={() => requestSort("phone")}>Phone</th>
                                                <th onClick={() => requestSort("email")}>Email</th>
                                                <th onClick={() => requestSort("gstNumber")}>GST Number</th>
                                                <th onClick={() => requestSort("panNumber")}>PAN Number</th>
                                                <th onClick={() => requestSort("paymentTerms")}>Payment Terms</th>
                                                <th onClick={() => requestSort("bankDetails")}>Bank Details</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {sortedData().map((supplier) => (
                                                <tr key={supplier.id}>
                                                    <td>{supplier.id}</td>
                                                    <td>{supplier.name}</td>
                                                    <td>{supplier.contactPerson}</td>
                                                    <td>{supplier.address}</td>
                                                    <td>{supplier.phone}</td>
                                                    <td>{supplier.email}</td>
                                                    <td>{supplier.gstNumber}</td>
                                                    <td>{supplier.panNumber}</td>
                                                    <td>{supplier.paymentTerms}</td>
                                                    <td>{supplier.bankDetails}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Filter Modal */}
                <Modal
                    show={isFilterModalVisible}
                    onHide={handleFilterCancel}
                    centered
                    backdrop="static"
                    keyboard={false}
                >
                    <Modal.Header closeButton>
                        <Modal.Title>Filter Suppliers</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <form onSubmit={handleFilterSubmit}>
                            <div className="form-group">
                                <label className="form-label">Supplier Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter supplier name"
                                    value={filterName}
                                    onChange={(e) => setFilterName(e.target.value)}
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Contact Person</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter contact person"
                                    value={filterContactPerson}
                                    onChange={(e) => setFilterContactPerson(e.target.value)}
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Email</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter email"
                                    value={filterEmail}
                                    onChange={(e) => setFilterEmail(e.target.value)}
                                />
                            </div>
                            <div className="d-flex justify-content-end">
                                <Button variant="secondary" className="me-2" onClick={handleResetFilters}>
                                    Reset
                                </Button>
                                <Button variant="light" className="me-2" onClick={handleFilterCancel}>
                                    Cancel
                                </Button>
                                <Button type="submit" variant="primary">
                                    Apply
                                </Button>
                            </div>
                        </form>
                    </Modal.Body>
                </Modal>

                {/* Edit Modal */}
                <Modal
                    show={isEditModalVisible}
                    onHide={() => setIsEditModalVisible(false)}
                    centered
                    backdrop="static"
                    keyboard={false}
                >
                    <Modal.Header closeButton>
                        <Modal.Title>Edit Supplier</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <form onSubmit={handleEditSubmit}>
                            <div className="form-group">
                                <label className="form-label">Supplier Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={editRecord?.name || ""}
                                    onChange={(e) =>
                                        setEditRecord({ ...editRecord, name: e.target.value })
                                    }
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Contact Person</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={editRecord?.contactPerson || ""}
                                    onChange={(e) =>
                                        setEditRecord({ ...editRecord, contactPerson: e.target.value })
                                    }
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Address</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={editRecord?.address || ""}
                                    onChange={(e) =>
                                        setEditRecord({ ...editRecord, address: e.target.value })
                                    }
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Phone</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={editRecord?.phone || ""}
                                    onChange={(e) =>
                                        setEditRecord({ ...editRecord, phone: e.target.value })
                                    }
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Email</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={editRecord?.email || ""}
                                    onChange={(e) =>
                                        setEditRecord({ ...editRecord, email: e.target.value })
                                    }
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">GST Number</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={editRecord?.gstNumber || ""}
                                    onChange={(e) =>
                                        setEditRecord({ ...editRecord, gstNumber: e.target.value })
                                    }
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">PAN Number</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={editRecord?.panNumber || ""}
                                    onChange={(e) =>
                                        setEditRecord({ ...editRecord, panNumber: e.target.value })
                                    }
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Payment Terms</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={editRecord?.paymentTerms || ""}
                                    onChange={(e) =>
                                        setEditRecord({ ...editRecord, paymentTerms: e.target.value })
                                    }
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Bank Details</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={editRecord?.bankDetails || ""}
                                    onChange={(e) =>
                                        setEditRecord({ ...editRecord, bankDetails: e.target.value })
                                    }
                                />
                            </div>
                            <div className="d-flex justify-content-end">
                                <Button
                                    variant="light"
                                    className="me-2"
                                    onClick={() => setIsEditModalVisible(false)}
                                >
                                    Cancel
                                </Button>
                                <Button type="submit" variant="primary">
                                    Save
                                </Button>
                            </div>
                        </form>
                    </Modal.Body>
                </Modal>

                {/* Delete Modal */}
                <Modal
                    show={isDeleteModalVisible}
                    onHide={() => setIsDeleteModalVisible(false)}
                    centered
                    backdrop="static"
                    keyboard={false}
                >
                    <Modal.Header closeButton>
                        <Modal.Title>Delete Supplier</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <p>Are you sure you want to delete this supplier?</p>
                        <div className="d-flex justify-content-end">
                            <Button
                                variant="light"
                                className="me-2"
                                onClick={() => setIsDeleteModalVisible(false)}
                            >
                                Cancel
                            </Button>
                            <Button variant="danger" onClick={confirmDelete}>
                                Delete
                            </Button>
                        </div>
                    </Modal.Body>
                </Modal>

                <AddSupplierModal />
            </div>
        </div>
    );
};

export default SupplierMasterList;