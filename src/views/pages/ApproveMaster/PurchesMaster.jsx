import React, { useState } from "react";
import { Table, Select, Modal, Button } from "antd";
import Breadcrumbs from "../../../components/Breadcrumbs";
import SearchBox from "../../../components/SearchBox";

const { Option } = Select;

const PurchesMaster = () => {
    const [data, setData] = useState([
        {
            id: 1,
            projectName: "Site A",
            boqNumber: "BOQ-101",
            poNo: "PO-001",
            poDate: "2025-05-01",
            supplierName: "ABC Supplies",
            itemName: "Cement OPC 43",
            brandName: "Ultratech",
            quantity: "500 Bags",
            deliveryDate: "2025-05-10",
            paymentTerms: "30 days credit",
            remarks: "Urgent Delivery",
            status: "Pending",
        },
        {
            id: 2,
            projectName: "Site B",
            boqNumber: "BOQ-102",
            poNo: "PO-002",
            poDate: "2025-05-02",
            supplierName: "XYZ Traders",
            itemName: "TMT Steel",
            brandName: "TATA",
            quantity: "200 Rods",
            deliveryDate: "2025-05-12",
            paymentTerms: "15 days credit",
            remarks: "For footing",
            status: "Pending",
        },
    ]);
    const [filteredData, setFilteredData] = useState(null);
    const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
    const [filterProjectName, setFilterProjectName] = useState("");
    const [filterBoqNumber, setFilterBoqNumber] = useState("");
    const [filterPoNo, setFilterPoNo] = useState("");
    const [filterSupplierName, setFilterSupplierName] = useState("");
    const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

    const handleStatusChange = (id, newStatus) => {
        const updated = data.map((item) =>
            item.id === id ? { ...item, status: newStatus } : item
        );
        setData(updated);
        if (filteredData) {
            const updatedFiltered = filteredData.map((item) =>
                item.id === id ? { ...item, status: newStatus } : item
            );
            setFilteredData(updatedFiltered);
        }
    };

    const showFilterModal = () => {
        setIsFilterModalVisible(true);
    };

    const handleFilterSubmit = (e) => {
        e.preventDefault();
        const filtered = data.filter((item) => {
            const projectNameMatch = filterProjectName
                ? item.projectName.toLowerCase().includes(filterProjectName.toLowerCase())
                : true;
            const boqNumberMatch = filterBoqNumber
                ? item.boqNumber.toLowerCase().includes(filterBoqNumber.toLowerCase())
                : true;
            const poNoMatch = filterPoNo
                ? item.poNo.toLowerCase().includes(filterPoNo.toLowerCase())
                : true;
            const supplierNameMatch = filterSupplierName
                ? item.supplierName.toLowerCase().includes(filterSupplierName.toLowerCase())
                : true;
            return projectNameMatch && boqNumberMatch && poNoMatch && supplierNameMatch;
        });
        setFilteredData(filtered);
        setIsFilterModalVisible(false);
    };

    const handleFilterCancel = () => {
        setIsFilterModalVisible(false);
    };

    const handleResetFilters = () => {
        setFilterProjectName("");
        setFilterBoqNumber("");
        setFilterPoNo("");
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

    const columns = [
        {
            title: "Project Name",
            dataIndex: "projectName",
            key: "projectName",
            sorter: true,
            onHeaderCell: () => ({
                onClick: () => requestSort("projectName"),
            }),
        },
        {
            title: "BOQ Number",
            dataIndex: "boqNumber",
            key: "boqNumber",
            sorter: true,
            onHeaderCell: () => ({
                onClick: () => requestSort("boqNumber"),
            }),
        },
        {
            title: "PO No.",
            dataIndex: "poNo",
            key: "poNo",
            sorter: true,
            onHeaderCell: () => ({
                onClick: () => requestSort("poNo"),
            }),
        },
        {
            title: "PO Date",
            dataIndex: "poDate",
            key: "poDate",
            sorter: true,
            onHeaderCell: () => ({
                onClick: () => requestSort("poDate"),
            }),
        },
        {
            title: "Supplier Name",
            dataIndex: "supplierName",
            key: "supplierName",
            sorter: true,
            onHeaderCell: () => ({
                onClick: () => requestSort("supplierName"),
            }),
        },
        {
            title: "Item Name",
            dataIndex: "itemName",
            key: "itemName",
            sorter: true,
            onHeaderCell: () => ({
                onClick: () => requestSort("itemName"),
            }),
        },
        {
            title: "Brand Name",
            dataIndex: "brandName",
            key: "brandName",
            sorter: true,
            onHeaderCell: () => ({
                onClick: () => requestSort("brandName"),
            }),
        },
        {
            title: "Quantity",
            dataIndex: "quantity",
            key: "quantity",
            sorter: true,
            onHeaderCell: () => ({
                onClick: () => requestSort("quantity"),
            }),
        },
        {
            title: "Delivery Date",
            dataIndex: "deliveryDate",
            key: "deliveryDate",
            sorter: true,
            onHeaderCell: () => ({
                onClick: () => requestSort("deliveryDate"),
            }),
        },
        {
            title: "Payment Terms",
            dataIndex: "paymentTerms",
            key: "paymentTerms",
            sorter: true,
            onHeaderCell: () => ({
                onClick: () => requestSort("paymentTerms"),
            }),
        },
        {
            title: "Remarks",
            dataIndex: "remarks",
            key: "remarks",
            sorter: true,
            onHeaderCell: () => ({
                onClick: () => requestSort("remarks"),
            }),
        },
        {
            title: "Status",
            dataIndex: "status",
            key: "status",
            render: (value, record) => (
                <Select
                    value={value}
                    onChange={(val) => handleStatusChange(record.id, val)}
                    style={{ width: 120 }}
                    className="form-control"
                >
                    <Option value="Pending">Pending</Option>
                    <Option value="Approved">Approved</Option>
                    <Option value="Rejected">Rejected</Option>
                </Select>
            ),
            sorter: true,
            onHeaderCell: () => ({
                onClick: () => requestSort("status"),
            }),
        },
    ];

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
                    .ant-table {
                        width: 100%;
                        min-width: 1800px;
                        border-collapse: separate;
                        border-spacing: 0;
                        border-radius: 10px;
                        overflow: hidden;
                    }
                    .ant-table-thead > tr > th {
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
                    .ant-table-tbody > tr > td {
                        padding: 14px 16px;
                        font-size: 0.95rem;
                        color: #333;
                        transition: background 0.2s ease;
                        border-bottom: 1px solid #e9ecef;
                    }
                    .ant-table-tbody > tr:hover > td {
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
                    .ant-modal-content {
                        border-radius: 10px;
                    }
                    .ant-modal-header {
                        background: #007bff;
                        color: white;
                        border-top-left-radius: 10px;
                        border-top-right-radius: 10px;
                        padding: 1rem 1.5rem;
                    }
                    .ant-modal-body {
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
                    .ant-btn-primary {
                        background: #007bff;
                        border-color: #007bff;
                        border-radius: 6px;
                        padding: 8px 16px;
                        font-size: 0.9rem;
                    }
                    .ant-btn-primary:hover {
                        background: #0056b3;
                        border-color: #0056b3;
                    }
                    .ant-btn-default {
                        border-radius: 6px;
                        padding: 8px 16px;
                        font-size: 0.9rem;
                    }
                    .ant-select-selector {
                        border-radius: 6px !important;
                        font-size: 0.95rem !important;
                    }
                `}
            </style>
            <div className="content container-fluid">
                <Breadcrumbs
                    maintitle="Purchase Master"
                    title="Dashboard"
                    subtitle="Purchase Master"
                />
                <div className="row mb-3">
                    <div className="d-flex justify-content-between">
                        <SearchBox />
                        <Button
                            className="filter-btn"
                            onClick={showFilterModal}
                        >
                            <i className="fa fa-filter mr-1" /> Filter
                        </Button>
                    </div>
                </div>
                <div className="row">
                    <div className="col-md-12">
                        <div className="table-responsive rounded">
                            <div className="container-fluid">
                                <div className="table-scroll-container">
                                    <Table
                                        columns={columns}
                                        dataSource={sortedData()}
                                        bordered
                                        pagination={false}
                                        rowKey="id"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Filter Modal */}
                <Modal
                    visible={isFilterModalVisible}
                    onCancel={handleFilterCancel}
                    footer={null}
                    centered
                    maskClosable={false}
                >
                    <div className="ant-modal-header">
                        <div className="ant-modal-title">Filter Purchase Master</div>
                    </div>
                    <div className="ant-modal-body">
                        <form onSubmit={handleFilterSubmit}>
                            <div className="form-group">
                                <label className="form-label">Project Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter Project Name"
                                    value={filterProjectName}
                                    onChange={(e) => setFilterProjectName(e.target.value)}
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">BOQ Number</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter BOQ Number"
                                    value={filterBoqNumber}
                                    onChange={(e) => setFilterBoqNumber(e.target.value)}
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">PO No.</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter PO No."
                                    value={filterPoNo}
                                    onChange={(e) => setFilterPoNo(e.target.value)}
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Supplier Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter Supplier Name"
                                    value={filterSupplierName}
                                    onChange={(e) => setFilterSupplierName(e.target.value)}
                                />
                            </div>
                            <div className="d-flex justify-content-end">
                                <Button className="ant-btn-default me-2" onClick={handleResetFilters}>
                                    Reset
                                </Button>
                                <Button className="ant-btn-default me-2" onClick={handleFilterCancel}>
                                    Cancel
                                </Button>
                                <Button type="primary" htmlType="submit">
                                    Apply
                                </Button>
                            </div>
                        </form>
                    </div>
                </Modal>
            </div>
        </div>
    );
};

export default PurchesMaster;