import React, { useState } from "react";
import { Table, Button, Modal } from "antd";
import { useNavigate } from "react-router-dom";
import Breadcrumbs from "../../../components/Breadcrumbs";
import SearchBox from "../../../components/SearchBox";

const Manpower = () => {
    const navigate = useNavigate();
    const [data, setData] = useState([
        {
            key: 1,
            jobOrder: "JO001",
            contractorBill: "CB001",
            work: "Masonry",
            labourQty: 4,
            rate: 1200,
            gst: 216, // 18% GST on 1200 * 1 = 216
            cost: 4 * 1200 + 216, // 4800 + 216 = 5016
            date: "2025-05-03",
        },
        {
            key: 2,
            jobOrder: "JO002",
            contractorBill: "CB002",
            work: "Painting",
            labourQty: 2,
            rate: 800,
            gst: 144, // 18% GST
            cost: 2 * 800 + 144, // 1600 + 144 = 1744
            date: "2025-05-02",
        },
    ]);
    const [filteredData, setFilteredData] = useState(null);
    const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
    const [filterJobOrder, setFilterJobOrder] = useState("");
    const [filterContractorBill, setFilterContractorBill] = useState("");
    const [filterWork, setFilterWork] = useState("");
    const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

    const showFilterModal = () => {
        setIsFilterModalVisible(true);
    };

    const handleFilterSubmit = (e) => {
        e.preventDefault();
        const filtered = data.filter((item) => {
            const jobOrderMatch = filterJobOrder
                ? item.jobOrder.toLowerCase().includes(filterJobOrder.toLowerCase())
                : true;
            const contractorBillMatch = filterContractorBill
                ? item.contractorBill.toLowerCase().includes(filterContractorBill.toLowerCase())
                : true;
            const workMatch = filterWork
                ? item.work.toLowerCase().includes(filterWork.toLowerCase())
                : true;
            return jobOrderMatch && contractorBillMatch && workMatch;
        });
        setFilteredData(filtered);
        setIsFilterModalVisible(false);
    };

    const handleFilterCancel = () => {
        setIsFilterModalVisible(false);
    };

    const handleResetFilters = () => {
        setFilterJobOrder("");
        setFilterContractorBill("");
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
            title: "Job Order",
            dataIndex: "jobOrder",
            key: "jobOrder",
            sorter: true,
            onHeaderCell: () => ({
                onClick: () => requestSort("jobOrder"),
            }),
        },
        {
            title: "Contractor Bill",
            dataIndex: "contractorBill",
            key: "contractorBill",
            sorter: true,
            onHeaderCell: () => ({
                onClick: () => requestSort("contractorBill"),
            }),
        },
        {
            title: "Work",
            dataIndex: "work",
            key: "work",
            sorter: true,
            onHeaderCell: () => ({
                onClick: () => requestSort("work"),
            }),
        },
        {
            title: "Labour Quantity",
            dataIndex: "labourQty",
            key: "labourQty",
            sorter: true,
            onHeaderCell: () => ({
                onClick: () => requestSort("labourQty"),
            }),
        },
        {
            title: "Rate",
            dataIndex: "rate",
            key: "rate",
            render: (value) => `₹${value}`,
            sorter: true,
            onHeaderCell: () => ({
                onClick: () => requestSort("rate"),
            }),
        },
        {
            title: "GST",
            dataIndex: "gst",
            key: "gst",
            render: (value) => `₹${value}`,
            sorter: true,
            onHeaderCell: () => ({
                onClick: () => requestSort("gst"),
            }),
        },
        {
            title: "Cost",
            dataIndex: "cost",
            key: "cost",
            render: (value) => `₹${value}`,
            sorter: true,
            onHeaderCell: () => ({
                onClick: () => requestSort("cost"),
            }),
        },
        {
            title: "Date",
            dataIndex: "date",
            key: "date",
            sorter: true,
            onHeaderCell: () => ({
                onClick: () => requestSort("date"),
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
                        background: #fa8c16;
                        border-color: #fa8c16;
                        color: #fff;
                        border-radius: 6px;
                        padding: 8px 16px;
                        font-size: 0.9rem;
                    }
                    .ant-btn-default:hover {
                        background: #d97706;
                        border-color: #d97706;
                    }
                `}
            </style>
            <div className="content container-fluid">
                <Breadcrumbs
                    maintitle="Manpower Cost"
                    title="Dashboard"
                    subtitle="Manpower Cost"
                />
                <div className="row mb-3">
                    <div className="d-flex justify-content-between align-items-center">
                        <SearchBox />
                        <div>
                            <Button
                                type="default"
                                className="filter-btn me-2"
                                onClick={showFilterModal}
                            >
                                <i className="fa fa-filter mr-1" /> Filter
                            </Button>
                            <Button
                                type="default"
                                onClick={() => navigate("/manpower-form")}
                            >
                                Add Manpower
                            </Button>
                        </div>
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
                                        pagination={{ pageSize: 5 }}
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
                        <div className="ant-modal-title">Filter Manpower Cost</div>
                    </div>
                    <div className="ant-modal-body">
                        <form onSubmit={handleFilterSubmit}>
                            <div className="form-group">
                                <label className="form-label">Job Order</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter Job Order"
                                    value={filterJobOrder}
                                    onChange={(e) => setFilterJobOrder(e.target.value)}
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Contractor Bill</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter Contractor Bill"
                                    value={filterContractorBill}
                                    onChange={(e) => setFilterContractorBill(e.target.value)}
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Work</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter Work"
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

export default Manpower;