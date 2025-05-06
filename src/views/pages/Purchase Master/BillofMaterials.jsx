import React, { useState } from "react";
import { Table, Input, Select, Button, Modal } from "antd";
import { useNavigate } from "react-router-dom";
import Breadcrumbs from "../../../components/Breadcrumbs";
import SearchBox from "../../../components/SearchBox";

const { Option } = Select;

const BillofMaterials = () => {
    const navigate = useNavigate();
    const [data, setData] = useState([
        {
            key: 1,
            workId: "WID001",
            materialName: "",
            unit: "Bag",
            qtyPerCum: "7",
            totalQty: "700 Bags",
            supplierName: "Select Supplier Name",
        },
        {
            key: 2,
            workId: "WID002",
            materialName: "",
            unit: "Cum",
            qtyPerCum: "0.85",
            totalQty: "85 Cum",
            supplierName: "Select Supplier Name",
        },
        {
            key: 3,
            workId: "WID003",
            materialName: "",
            unit: "Cum",
            qtyPerCum: "0.45",
            totalQty: "45 Cum",
            supplierName: "Select Supplier Name",
        },
        {
            key: 4,
            workId: "WID004",
            materialName: "",
            unit: "Ton",
            qtyPerCum: "0.12",
            totalQty: "12 Ton",
            supplierName: "Select Supplier Name",
        },
        {
            key: 5,
            workId: "WID005",
            materialName: "",
            unit: "KL",
            qtyPerCum: "0.15",
            totalQty: "15 KL",
            supplierName: "Select Supplier Name",
        },
    ]);
    const [filteredData, setFilteredData] = useState(null);
    const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
    const [filterWorkId, setFilterWorkId] = useState("");
    const [filterMaterialName, setFilterMaterialName] = useState("");
    const [filterSupplierName, setFilterSupplierName] = useState("");
    const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

    const supplierOptions = [
        "ABC Cement Supply",
        "XYZ Aggregates",
        "LMN Sand Traders",
        "Steel House Pvt Ltd",
        "In-house",
    ];

    const handleInputChange = (value, key, field) => {
        const updatedData = data.map((item) =>
            item.key === key ? { ...item, [field]: value } : item
        );
        setData(updatedData);
        if (filteredData) {
            const updatedFiltered = filteredData.map((item) =>
                item.key === key ? { ...updatedData.find(d => d.key === key) } : item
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
            const workIdMatch = filterWorkId
                ? item.workId.toLowerCase().includes(filterWorkId.toLowerCase())
                : true;
            const materialNameMatch = filterMaterialName
                ? item.materialName.toLowerCase().includes(filterMaterialName.toLowerCase())
                : true;
            const supplierNameMatch = filterSupplierName
                ? item.supplierName.toLowerCase().includes(filterSupplierName.toLowerCase())
                : true;
            return workIdMatch && materialNameMatch && supplierNameMatch;
        });
        setFilteredData(filtered);
        setIsFilterModalVisible(false);
    };

    const handleFilterCancel = () => {
        setIsFilterModalVisible(false);
    };

    const handleResetFilters = () => {
        setFilterWorkId("");
        setFilterMaterialName("");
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
            title: "Sl. No.",
            dataIndex: "key",
            key: "slNo",
            align: "center",
            sorter: true,
            onHeaderCell: () => ({
                onClick: () => requestSort("key"),
            }),
        },
        {
            title: "Work Id",
            dataIndex: "workId",
            key: "workId",
            align: "center",
            sorter: true,
            onHeaderCell: () => ({
                onClick: () => requestSort("workId"),
            }),
        },
        {
            title: "Material Name",
            dataIndex: "materialName",
            key: "materialName",
            align: "center",
            sorter: true,
            onHeaderCell: () => ({
                onClick: () => requestSort("materialName"),
            }),
            render: (text, record) => (
                <Input
                    type="text"
                    value={record.materialName}
                    onChange={(e) =>
                        handleInputChange(e.target.value, record.key, "materialName")
                    }
                    className="form-control"
                />
            ),
        },
        {
            title: "Unit",
            dataIndex: "unit",
            key: "unit",
            align: "center",
            sorter: true,
            onHeaderCell: () => ({
                onClick: () => requestSort("unit"),
            }),
        },
        {
            title: "Qty per Cum",
            dataIndex: "qtyPerCum",
            key: "qtyPerCum",
            align: "center",
            render: (text, record) => (
                <Input
                    type="text"
                    value={record.qtyPerCum}
                    onChange={(e) =>
                        handleInputChange(e.target.value, record.key, "qtyPerCum")
                    }
                    className="form-control"
                />
            ),
        },
        {
            title: "Total Qty (for 100 Cum)",
            dataIndex: "totalQty",
            key: "totalQty",
            align: "center",
            sorter: true,
            onHeaderCell: () => ({
                onClick: () => requestSort("totalQty"),
            }),
        },
        {
            title: "Supplier Name",
            dataIndex: "supplierName",
            key: "supplierName",
            align: "center",
            render: (text, record) => (
                <Select
                    style={{ width: "100%" }}
                    value={record.supplierName}
                    onChange={(value) =>
                        handleInputChange(value, record.key, "supplierName")
                    }
                >
                    {supplierOptions.map((supplier) => (
                        <Option key={supplier} value={supplier}>
                            {supplier}
                        </Option>
                    ))}
                </Select>
            ),
        },
        {
            title: "Action",
            key: "action",
            align: "center",
            render: (_, record) => (
                <Button type="primary" onClick={() => navigate("/podetails")}>
                    Generate PO
                </Button>
            ),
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
                        border-radiusCONCLUSION: 6px;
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
                <div className="d-flex justify-content-between"a>
                    <Breadcrumbs
                        maintitle="Bill of Materials"
                        title="Dashboard"
                        subtitle="Bill of Materials"
                    />

                    <div>
                        <div
                            onClick={() => navigate(-1)}
                            className=" btn btn-primary btn-sm waves-effect waves-light text-center"
                            style={{ minWidth: '85px' }}
                        >
                            <i className="fa fa-arrow-left mr-1" /> Back
                        </div>
                    </div>
                </div>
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
                                    <Table
                                        bordered
                                        dataSource={sortedData()}
                                        columns={columns}
                                        pagination={false}
                                        rowKey="key"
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
                        <div className="ant-modal-title">Filter Bill of Materials</div>
                    </div>
                    <div className="ant-modal-body">
                        <form onSubmit={handleFilterSubmit}>
                            <div className="form-group">
                                <label className="form-label">Work ID</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter Work ID"
                                    value={filterWorkId}
                                    onChange={(e) => setFilterWorkId(e.target.value)}
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Material Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter material name"
                                    value={filterMaterialName}
                                    onChange={(e) => setFilterMaterialName(e.target.value)}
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

export default BillofMaterials;