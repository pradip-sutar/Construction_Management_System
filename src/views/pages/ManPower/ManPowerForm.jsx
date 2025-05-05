import React, { useState } from "react";
import { Table, InputNumber, Select, Button, Modal } from "antd";
import Breadcrumbs from "../../../components/Breadcrumbs";
import SearchBox from "../../../components/SearchBox";
import { useNavigate } from "react-router-dom";

const { Option } = Select;

const ManpowerForm = () => {
    const navigate = useNavigate();
    const [data, setData] = useState([
        {
            key: 1,
            boqCode: null,
            skill: null,
            qty: 0,
            duration: 0,
            rate: 0,
        },
    ]);
    const [filteredData, setFilteredData] = useState(null);
    const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
    const [filterBoqCode, setFilterBoqCode] = useState("");
    const [filterSkill, setFilterSkill] = useState("");
    const [filterQty, setFilterQty] = useState("");
    const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

    const handleChange = (value, key, field) => {
        const updatedData = data.map((row) =>
            row.key === key ? { ...row, [field]: value } : row
        );
        setData(updatedData);
        if (filteredData) {
            const updatedFiltered = filteredData.map((row) =>
                row.key === key ? { ...updatedData.find(d => d.key === key) } : row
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
            const boqCodeMatch = filterBoqCode
                ? item.boqCode?.toLowerCase().includes(filterBoqCode.toLowerCase())
                : true;
            const skillMatch = filterSkill
                ? item.skill?.toLowerCase().includes(filterSkill.toLowerCase())
                : true;
            const qtyMatch = filterQty
                ? item.qty.toString().includes(filterQty)
                : true;
            return boqCodeMatch && skillMatch && qtyMatch;
        });
        setFilteredData(filtered);
        setIsFilterModalVisible(false);
    };

    const handleFilterCancel = () => {
        setIsFilterModalVisible(false);
    };

    const handleResetFilters = () => {
        setFilterBoqCode("");
        setFilterSkill("");
        setFilterQty("");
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
            const aValue = a[sortConfig.key] || "";
            const bValue = b[sortConfig.key] || "";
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
            title: "Sl No",
            dataIndex: "key",
            render: (text, record, index) => index + 1,
            sorter: true,
            onHeaderCell: () => ({
                onClick: () => requestSort("key"),
            }),
        },
        {
            title: "BOQ Work Item Code",
            dataIndex: "boqCode",
            render: (value, record) => (
                <Select
                    placeholder="Select Code"
                    value={value}
                    onChange={(val) => handleChange(val, record.key, "boqCode")}
                    style={{ width: 150 }}
                    className="form-control"
                >
                    <Option value="BOQ-101">BOQ-101</Option>
                    <Option value="BOQ-102">BOQ-102</Option>
                </Select>
            ),
            sorter: true,
            onHeaderCell: () => ({
                onClick: () => requestSort("boqCode"),
            }),
        },
        {
            title: "Skill Category",
            dataIndex: "skill",
            render: (value, record) => (
                <Select
                    placeholder="Select Skill"
                    value={value}
                    onChange={(val) => handleChange(val, record.key, "skill")}
                    style={{ width: 150 }}
                    className="form-control"
                >
                    <Option value="Mason">Mason</Option>
                    <Option value="Carpenter">Carpenter</Option>
                    <Option value="Labor">Labor</Option>
                </Select>
            ),
            sorter: true,
            onHeaderCell: () => ({
                onClick: () => requestSort("skill"),
            }),
        },
        {
            title: "Qty Required",
            dataIndex: "qty",
            render: (value, record) => (
                <InputNumber
                    min={0}
                    value={value}
                    onChange={(val) => handleChange(val, record.key, "qty")}
                    className="form-control"
                />
            ),
            sorter: true,
            onHeaderCell: () => ({
                onClick: () => requestSort("qty"),
            }),
        },
        {
            title: "Duration (Days)",
            dataIndex: "duration",
            render: (value, record) => (
                <InputNumber
                    min={0}
                    value={value}
                    onChange={(val) => handleChange(val, record.key, "duration")}
                    className="form-control"
                />
            ),
            sorter: true,
            onHeaderCell: () => ({
                onClick: () => requestSort("duration"),
            }),
        },
        {
            title: "Rate per Day",
            dataIndex: "rate",
            render: (value, record) => (
                <InputNumber
                    min={0}
                    value={value}
                    onChange={(val) => handleChange(val, record.key, "rate")}
                    className="form-control"
                />
            ),
            sorter: true,
            onHeaderCell: () => ({
                onClick: () => requestSort("rate"),
            }),
        },
        {
            title: "Total Cost",
            dataIndex: "totalCost",
            render: (_, record) => {
                const total = (record.qty || 0) * (record.duration || 0) * (record.rate || 0);
                return `₹ ${total.toLocaleString()}`;
            },
            sorter: true,
            onHeaderCell: () => ({
                onClick: () => requestSort("totalCost"),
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
                        border-radius: 6px;
                        padding: 8px 16px;
                        font-size: 0.9rem;
                    }
                    .ant-select-selector {
                        border-radius: 6px !important;
                        font-size: 0.95rem !important;
                    }
                    .ant-input-number {
                        border-radius: 6px !important;
                        font-size: 0.95rem !important;
                    }
                    .action-buttons {
                        display: flex;
                        justify-content: flex-end;
                        gap: 16px;
                        margin-top: 20px;
                    }
                `}
            </style>
            <div className="content container-fluid">
                <div className="d-flex justify-content-between">
                    <Breadcrumbs
                        maintitle="Manpower Form"
                        title="Dashboard"
                        subtitle="Manpower Form"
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
                                        dataSource={sortedData()}
                                        columns={columns}
                                        pagination={false}
                                        bordered
                                        rowKey="key"
                                    />
                                </div>
                                <div className="action-buttons">
                                    <Button type="primary">
                                        Submit
                                    </Button>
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
                        <div className="ant-modal-title">Filter Manpower Form</div>
                    </div>
                    <div className="ant-modal-body">
                        <form onSubmit={handleFilterSubmit}>
                            <div className="form-group">
                                <label className="form-label">BOQ Work Item Code</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter BOQ Code"
                                    value={filterBoqCode}
                                    onChange={(e) => setFilterBoqCode(e.target.value)}
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Skill Category</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter Skill"
                                    value={filterSkill}
                                    onChange={(e) => setFilterSkill(e.target.value)}
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Qty Required</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter Quantity"
                                    value={filterQty}
                                    onChange={(e) => setFilterQty(e.target.value)}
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

export default ManpowerForm;