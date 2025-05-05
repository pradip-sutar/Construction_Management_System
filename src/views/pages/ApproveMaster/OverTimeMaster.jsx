import React from "react";
import { Link } from "react-router-dom";
import { Avatar_02, Avatar_09 } from "../../../Routes/ImagePath";
import { Table } from "antd";
import Breadcrumbs from "../../../components/Breadcrumbs";
import SearchBox from "../../../components/SearchBox";
import AddOverTime from "../../../components/modelpopup/AddOverTime";
import DeleteModal from "../../../components/modelpopup/DeleteModal";

const OverTime = () => {
  const statsData = [
    {
      title: "Total Overtime Employee",
      value: 23,
      month: "this month",
    },
    {
      title: "Total Overtime",
      value: 12,
      month: "this month",
    },
    {
      title: "Total Overtime Hours",
      value: 118,
      month: "this month",
    }
  ];
  const data = [
    {
      id: 1,
      image: Avatar_02,
      name: "John Doe",
      role: "Web Designer",
      description: "Lorem ipsum dollar",
      ottype: "Normal day OT 1.5x",
      othours: "2",
      otdate: "1 Jan 2023",
      apimage: Avatar_09,
      approvedby: "Richard Miles",
      status: "New",
    },
  ];

  const columns = [
    {
      title: "#",
      dataIndex: "id",
      sorter: (a, b) => a.id.length - b.id.length,
    },
    {
      title: "Name",
      dataIndex: "name",
      render: (text, record) => (
        <span className="table-avatar">
          <Link to="/profile" className="avatar">
            <img alt="" src={record.image} />
          </Link>
          <Link to="/profile">{text}</Link>
        </span>
      ),
      sorter: (a, b) => a.name.length - b.name.length,
    },
    {
      title: "OT To",
      dataIndex: "otdate",
      sorter: (a, b) => a.otdate.length - b.otdate.length,
    },
    {
      title: "OT from",
      dataIndex: "otdate",
      sorter: (a, b) => a.otdate.length - b.otdate.length,
    },
    {
      title: "OT Hours",
      dataIndex: "othours",
      sorter: (a, b) => a.othours.length - b.othours.length,
    },
    {
      title: "Shift",
      dataIndex: "ottype",
      sorter: (a, b) => a.ottype.length - b.ottype.length,
    },
    {
      title: "Description",
      dataIndex: "description",
      sorter: (a, b) => a.description.length - b.description.length,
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
          .ant-table-thead th {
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
          .action-icon {
            font-size: 1rem;
            transition: transform 0.2s ease;
            padding: 6px;
            border-radius: 4px;
          }
          .action-icon:hover {
            transform: scale(1.1);
          }
          .btn-outline-success, .btn-outline-danger, .btn-outline-primary {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 32px;
            height: 32px;
            padding: 0;
            margin: 0 4px;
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
          .badge {
            padding: 6px 12px;
            border-radius: 12px;
            font-size: 0.85rem;
            font-weight: 500;
            cursor: pointer;
            display: inline-block;
            min-width: 80px;
            text-align: center;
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
            font-size: 0.957rem;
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
          .dashboard-card {
            background: #ffffff;
            border-radius: 12px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
            transition: transform 0.3s ease, box-shadow 0.3s ease;
          }
          .dashboard-card:hover {
            transform: translateY(-6px);
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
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
          .table-avatar img {
            width: 32px;
            height: 32px;
            border-radius: 50%;
            margin-right: 8px;
          }
          .action-label {
            text-align: center;
          }
          .status-dropdown-toggle::after {
            margin-left: 8px;
            vertical-align: middle;
          }
        `}
      </style>
      <div className="content container-fluid">
        <Breadcrumbs
          maintitle="Overtime"
          title="Dashboard"
          subtitle="Overtime"
        />

        <div className="row justify-content-center mb-4">
          {statsData.map((data, index) => (
            <div className="col-md-3 col-sm-6 mb-4" key={index}>
              <div className="dashboard-card p-4 text-center">
                <h3 className="text-primary mb-2">
                  <b>{data.value} {data.month && <small>{data.month}</small>}</b>
                </h3>
                <p className="mb-0 fw-semibold text-dark">{data.title}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="row mb-3">
          <div className="d-flex justify-content-between">
            <SearchBox />
            <button
              className="filter-btn"
              data-bs-toggle="modal"
              data-bs-target="#filterModal"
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
                    className="table-striped shadow-sm"
                    columns={columns}
                    dataSource={data}
                    rowKey={(record) => record.id}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <AddOverTime />
      <DeleteModal Name="Delete Overtime" />
    </div>
  );
};

export default OverTime;