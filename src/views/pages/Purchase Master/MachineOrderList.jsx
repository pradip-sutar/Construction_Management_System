import React, { useState } from "react";
import { Modal, Button } from "react-bootstrap";
import Breadcrumbs from "../../../components/Breadcrumbs";
import SearchBox from "../../../components/SearchBox";

const MachineOrderList = () => {
    const [data, setData] = useState([
        {
            id: 1,
            mroId: "MRO001",
            machineName: "Excavator",
            requiredQty: "2 Units",
            hours: "48",
            totalAmount: "$4800",
            supplierName: "Heavy Equip Co.",
        },
        {
            id: 2,
            mroId: "MRO002",
            machineName: "Concrete Mixer",
            requiredQty: "3 Units",
            hours: "36",
            totalAmount: "$2700",
            supplierName: "Machinery Rentals Ltd",
        },
        {
            id: 3,
            mroId: "MRO003",
            machineName: "Crane",
            requiredQty: "1 Unit",
            hours: "24",
            totalAmount: "$3600",
            supplierName: "Industrial Tools Inc",
        },
    ]);
    const [filteredData, setFilteredData] = useState(null);
    const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
    const [filterMroId, setFilterMroId] = useState("");
    const [filterMachineName, setFilterMachineName] = useState("");
    const [filterSupplierName, setFilterSupplierName] = useState("");
    const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

    const showFilterModal = () => {
        setIsFilterModalVisible(true);
    };

    const handleFilterSubmit = (e) => {
        e.preventDefault();
        const filtered = data.filter((item) => {
            const mroIdMatch = filterMroId
                ? item.mroId.toLowerCase().includes(filterMroId.toLowerCase())
                : true;
            const machineNameMatch = filterMachineName
                ? item.machineName.toLowerCase().includes(filterMachineName.toLowerCase())
                : true;
            const supplierNameMatch = filterSupplierName
                ? item.supplierName.toLowerCase().includes(filterSupplierName.toLowerCase())
                : true;
            return mroIdMatch && machineNameMatch && supplierNameMatch;
        });
        setFilteredData(filtered);
        setIsFilterModalVisible(false);
    };

    const handleFilterCancel = () => {
        setIsFilterModalVisible(false);
    };

    const handleResetFilters = () => {
        setFilterMroId("");
        setFilterMachineName("");
        setFilterSupplierName("");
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
        const sorted = filteredData || data;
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
                    .form-control {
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
                `}
            </style>
            <div className="content container-fluid">
                <Breadcrumbs
                    maintitle="Machine Order List"
                    title="Dashboard"
                    subtitle="Machine Order List"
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
                                                <th onClick={() => requestSort("mroId")}>MRO ID</th>
                                                <th onClick={() => requestSort("machineName")}>Machine Name</th>
                                                <th onClick={() => requestSort("requiredQty")}>Required Qty</th>
                                                <th onClick={() => requestSort("hours")}>Hours</th>
                                                <th onClick={() => requestSort("totalAmount")}>Total Amount</th>
                                                <th onClick={() => requestSort("supplierName")}>Supplier Name</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {sortedData().map((row) => (
                                                <tr key={row.id}>
                                                    <td>{row.mroId}</td>
                                                    <td>{row.machineName}</td>
                                                    <td>{row.requiredQty}</td>
                                                    <td>{row.hours}</td>
                                                    <td>{row.totalAmount}</td>
                                                    <td>{row.supplierName}</td>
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
                        <Modal.Title>Filter Machine Order List</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <form onSubmit={handleFilterSubmit}>
                            <div className="form-group">
                                <label className="form-label">MRO ID</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter MRO ID"
                                    value={filterMroId}
                                    onChange={(e) => setFilterMroId(e.target.value)}
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Machine Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter machine name"
                                    value={filterMachineName}
                                    onChange={(e) => setFilterMachineName(e.target.value)}
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Supplier Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter supplier name"
                                    value={filterSupplierName}
                                    onChange={(e) => setFilterSupplierName(e.target.value)}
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
            </div>
        </div>
    );
};

export default MachineOrderList;