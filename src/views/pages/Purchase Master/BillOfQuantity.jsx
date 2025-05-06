import React, { useState } from "react";
import { Table, Input, Button, Modal } from "antd";
import { useNavigate } from "react-router-dom";
import Breadcrumbs from "../../../components/Breadcrumbs";
import SearchBox from "../../../components/SearchBox";

const BillOfQuantity = () => {
    const navigate = useNavigate();
    const [data, setData] = useState([
        { id: 1, mile_stone: "ffd", sub_mile: "sbcd", work: "gnxwg", work_id: "1", unit: "", quantity: "", rate: "", amount: "" },
        { id: 2, mile_stone: "fddfv", sub_mile: "sbcd", work: "gnxwg", work_id: "2", unit: "", quantity: "", rate: "", amount: "" },
        { id: 3, mile_stone: "fdv", sub_mile: "sbcd", work: "gnxwg", work_id: "3", unit: "", quantity: "", rate: "", amount: "" },
    ]);
    const [filteredData, setFilteredData] = useState(null);
    const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
    const [filterMilestone, setFilterMilestone] = useState("");
    const [filterSubMilestone, setFilterSubMilestone] = useState("");
    const [filterWork, setFilterWork] = useState("");
    const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

    const handleInputChange = (value, recordId, key) => {
        const newData = data.map((item) => {
            if (item.id === recordId) {
                const updatedItem = { ...item, [key]: value };
                if (key === "quantity" || key === "rate") {
                    const qty = key === "quantity" ? parseFloat(value) : parseFloat(item.quantity);
                    const rate = key === "rate" ? parseFloat(value) : parseFloat(item.rate);
                    const amount = !isNaN(qty) && !isNaN(rate) ? (qty * rate).toFixed(2) : "";
                    updatedItem.amount = amount;
                }
                return updatedItem;
            }
            return item;
        });
        setData(newData);
        if (filteredData) {
            const updatedFiltered = filteredData.map((item) =>
                item.id === recordId ? { ...newData.find(d => d.id === recordId) } : item
            );
            setFilteredData(updatedFiltered);
        }
    };

    const handleSubmit = () => {
        console.log("Submitted Data:", filteredData || data);
        alert("Data submitted! Check console for details.");
    };

    const showFilterModal = () => {
        setIsFilterModalVisible(true);
    };

    const handleFilterSubmit = (e) => {
        e.preventDefault();
        const filtered = data.filter((item) => {
            const milestoneMatch = filterMilestone
                ? item.mile_stone.toLowerCase().includes(filterMilestone.toLowerCase())
                : true;
            const subMilestoneMatch = filterSubMilestone
                ? item.sub_mile.toLowerCase().includes(filterSubMilestone.toLowerCase())
                : true;
            const workMatch = filterWork
                ? item.work.toLowerCase().includes(filterWork.toLowerCase())
                : true;
            return milestoneMatch && subMilestoneMatch && workMatch;
        });
        setFilteredData(filtered);
        setIsFilterModalVisible(false);
    };

    const handleFilterCancel = () => {
        setIsFilterModalVisible(false);
    };

    const handleResetFilters = () => {
        setFilterMilestone("");
        setFilterSubMilestone("");
        setFilterWork("");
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
            render: (_, __, index) => index + 1,
            align: "center",
            width: "80px",
        },
        {
            title: "Milestone",
            dataIndex: "mile_stone",
            align: "center",
            sorter: true,
            onHeaderCell: () => ({
                onClick: () => requestSort("mile_stone"),
            }),
        },
        {
            title: "Sub-Milestone",
            dataIndex: "sub_mile",
            align: "center",
            sorter: true,
            onHeaderCell: () => ({
                onClick: () => requestSort("sub_mile"),
            }),
        },
        {
            title: "Work",
            dataIndex: "work",
            align: "center",
            sorter: true,
            onHeaderCell: () => ({
                onClick: () => requestSort("work"),
            }),
        },
        {
            title: "Work ID",
            dataIndex: "work_id",
            align: "center",
            sorter: true,
            onHeaderCell: () => ({
                onClick: () => requestSort("work_id"),
            }),
        },
        {
            title: "Unit",
            dataIndex: "unit",
            align: "center",
            render: (_, record) => (
                <Input
                    type="text"
                    value={record.unit}
                    onChange={(e) => handleInputChange(e.target.value, record.id, "unit")}
                    className="form-control"
                />
            ),
        },
        {
            title: "Quantity",
            dataIndex: "quantity",
            align: "center",
            render: (_, record) => (
                <Input
                    type="text"
                    value={record.quantity}
                    onChange={(e) => handleInputChange(e.target.value, record.id, "quantity")}
                    className="form-control"
                />
            ),
        },
        {
            title: "Rate",
            dataIndex: "rate",
            align: "center",
            render: (_, record) => (
                <Input
                    type="text"
                    value={record.rate}
                    onChange={(e) => handleInputChange(e.target.value, record.id, "rate")}
                    className="form-control"
                />
            ),
        },
        {
            title: "Amount",
            dataIndex: "amount",
            align: "center",
            render: (_, record) => (
                <Input
                    type="text"
                    value={record.amount}
                    onChange={(e) => handleInputChange(e.target.value, record.id, "amount")}
                    className="form-control"
                    disabled
                />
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
                `}
            </style>
            <div className="content container-fluid">
                <div className="d-flex justify-content-between">
                    <Breadcrumbs
                        maintitle="Bill of quantity"
                        title="Dashboard"
                        subtitle="Bill of quantity"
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
                                        columns={columns}
                                        dataSource={sortedData()}
                                        rowKey="id"
                                        pagination={false}
                                    />
                                    <div style={{ display: "flex", justifyContent: "flex-end", gap: "16px", marginTop: "20px" }}>
                                        <Button className="p-2" type="primary" onClick={() => navigate("/machinery-materials")}>
                                            Generate MRO
                                        </Button>
                                        <Button type="primary" onClick={() => navigate("/bill-materials")}>
                                            Generate BOM
                                        </Button>
                                        <Button type="primary" onClick={() => navigate("/manpower")}>
                                            Generate Manpower Requisition
                                        </Button>
                                        <Button type="primary" onClick={handleSubmit}>
                                            Submit
                                        </Button>
                                    </div>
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
                        <div className="ant-modal-title">Filter Bill of Quantity</div>
                    </div>
                    <div className="ant-modal-body">
                        <form onSubmit={handleFilterSubmit}>
                            <div className="form-group">
                                <label className="form-label">Milestone</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter milestone"
                                    value={filterMilestone}
                                    onChange={(e) => setFilterMilestone(e.target.value)}
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Sub-Milestone</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter sub-milestone"
                                    value={filterSubMilestone}
                                    onChange={(e) => setFilterSubMilestone(e.target.value)}
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Work</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter work"
                                    value={filterWork}
                                    onChange={(e) => setFilterWork(e.target.value)}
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

export default BillOfQuantity;