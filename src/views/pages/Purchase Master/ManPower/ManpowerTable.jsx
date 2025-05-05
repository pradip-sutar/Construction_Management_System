import React, { useState } from "react";
import { Table, Input, Select, Button, Modal } from "antd";
import { useNavigate } from "react-router-dom";
import Breadcrumbs from "../../../../components/Breadcrumbs";
import SearchBox from "../../../../components/SearchBox";

const { Option } = Select;

const ManpowerTable = () => {
  const navigate = useNavigate();
  const [data, setData] = useState([
    {
      id: 1,
      workId: "WID101",
      type: "Mason",
      qtyPerDay: 8,
      totalDays: 10,
      contractor: "Ram Construction Co.",
    },
    {
      id: 2,
      workId: "WID102",
      type: "Helper",
      qtyPerDay: 16,
      totalDays: 10,
      contractor: "Ram Construction Co.",
    },
    {
      id: 3,
      workId: "WID103",
      type: "Bar Bender",
      qtyPerDay: 4,
      totalDays: 10,
      contractor: "Ram Construction Co.",
    },
    {
      id: 4,
      workId: "WID104",
      type: "Shuttering Carpenter",
      qtyPerDay: 6,
      totalDays: 10,
      contractor: "Ram Construction Co.",
    },
  ]);
  const [filteredData, setFilteredData] = useState(null);
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
  const [filterWorkId, setFilterWorkId] = useState("");
  const [filterType, setFilterType] = useState("");
  const [filterContractor, setFilterContractor] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

  const contractorOptions = [
    "Ram Construction Co.",
    "Shyam Builders",
    "L&T Contractors",
    "ABC Infra Solutions",
  ];

  const handleInputChange = (value, recordId, key) => {
    const newData = data.map((item) => {
      if (item.id === recordId) {
        return { ...item, [key]: value };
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

  const showFilterModal = () => {
    setIsFilterModalVisible(true);
  };

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    const filtered = data.filter((item) => {
      const workIdMatch = filterWorkId
        ? item.workId.toLowerCase().includes(filterWorkId.toLowerCase())
        : true;
      const typeMatch = filterType
        ? item.type.toLowerCase().includes(filterType.toLowerCase())
        : true;
      const contractorMatch = filterContractor
        ? item.contractor.toLowerCase().includes(filterContractor.toLowerCase())
        : true;
      return workIdMatch && typeMatch && contractorMatch;
    });
    setFilteredData(filtered);
    setIsFilterModalVisible(false);
  };

  const handleFilterCancel = () => {
    setIsFilterModalVisible(false);
  };

  const handleResetFilters = () => {
    setFilterWorkId("");
    setFilterType("");
    setFilterContractor("");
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
      sorter: true,
      onHeaderCell: () => ({
        onClick: () => requestSort("id"),
      }),
    },
    {
      title: "Work ID",
      dataIndex: "workId",
      key: "workId",
      align: "center",
      sorter: true,
      onHeaderCell: () => ({
        onClick: () => requestSort("workId"),
      }),
    },
    {
      title: "Manpower Type",
      dataIndex: "type",
      align: "center",
      sorter: true,
      onHeaderCell: () => ({
        onClick: () => requestSort("type"),
      }),
    },
    {
      title: "Qty per Day",
      dataIndex: "qtyPerDay",
      align: "center",
      render: (text, record) => (
        <Input
          type="number"
          value={record.qtyPerDay}
          onChange={(e) =>
            handleInputChange(Number(e.target.value), record.id, "qtyPerDay")
          }
          className="form-control"
        />
      ),
    },
    {
      title: "Total Days",
      dataIndex: "totalDays",
      align: "center",
      render: (text, record) => (
        <Input
          type="number"
          value={record.totalDays}
          onChange={(e) =>
            handleInputChange(Number(e.target.value), record.id, "totalDays")
          }
          className="form-control"
        />
      ),
    },
    {
      title: "Total Man-Days",
      key: "totalManDays",
      align: "center",
      render: (_, record) => record.qtyPerDay * record.totalDays,
    },
    {
      title: "Contractor Name",
      dataIndex: "contractor",
      align: "center",
      render: (text, record) => (
        <Select
          value={record.contractor}
          onChange={(value) =>
            handleInputChange(value, record.id, "contractor")
          }
          style={{ width: 200 }}
          className="form-control"
        >
          {contractorOptions.map((name) => (
            <Option key={name} value={name}>
              {name}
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
        <Button type="primary" onClick={() => navigate("/jobdetails")}>
          Generate Job Order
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
                         min-width: 1500px;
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
        <div className="d-flex justify-content-between">
          <Breadcrumbs
            maintitle="Manpower Requirement"
            title="Dashboard"
            subtitle="Manpower Requirement"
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
            <div className="ant-modal-title">Filter Manpower Requirements</div>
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
                <label className="form-label">Manpower Type</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter manpower type"
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Contractor Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter contractor name"
                  value={filterContractor}
                  onChange={(e) => setFilterContractor(e.target.value)}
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

export default ManpowerTable;