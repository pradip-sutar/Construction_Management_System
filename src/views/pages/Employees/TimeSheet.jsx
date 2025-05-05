import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Table } from "antd";
import {
  Avatar_01,
  Avatar_02,
  Avatar_03,
  Avatar_04,
  Avatar_05,
  Avatar_06,
  Avatar_07,
  Avatar_08,
  Avatar_09,
  Avatar_10,
} from "../../../Routes/ImagePath";
import Breadcrumbs from "../../../components/Breadcrumbs";
import SearchBox from "../../../components/SearchBox";
import DeleteModal from "../../../components/modelpopup/DeleteModal";
import { AddTimeSheetModelPopup } from "../../../components/modelpopup/AddTimeSheetModelPopup";
import axios from "axios";

const TimeSheet = () => {
  const [timesheets, setTimesheets] = useState([]);
  const [selectedDesignations, setSelectedDesignations] = useState(null);
  const [loading, setLoading] = useState(true);
  console.log(timesheets)
  const fetchEmployeeName = async (employee_id) => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_BACKEND_API}/employees/employee/${employee_id}`
      );
      return response?.data?.first_name+" " +response?.data?.last_name || "Unknown"; // Return the employee name or fallback to "Unknown"
    } catch (error) {
      console.log(error);
      return "Unknown"; // In case of an error, return "Unknown"
    }
  };

  const getAllTimesheets = async () => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_BACKEND_API}/employees/timesheets/`
      );
      if (response?.data) {
        // For each timesheet, fetch the corresponding employee name
        const timesheetsWithNames = await Promise.all(
          response.data.map(async (timesheet) => {
            const employeeName = await fetchEmployeeName(timesheet.employee_id);
            return { ...timesheet, employee_name: employeeName };
          })
        );
        setTimesheets(timesheetsWithNames);
      } else {
        setTimesheets([]);
      }
    } catch (error) {
      console.log(error);
      setTimesheets([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAllTimesheets();
  }, []);
  const handleEditClick = (department) => {
    setSelectedDesignations(department);
  };




  const columns = [
    {
      title: "Name",
      dataIndex: "employee_name",
      render: (text, record) => (
        <span className="table-avatar">
          <Link to="/profile" className="avatar">
            <img alt="img" src={`${record.img}`} /> {/* Updated field name */}
          </Link>
          {text} <span>{record.role}</span>
        </span>
      ),
      sorter: (a, b) => a.name.length - b.name.length,
    },
    {
      title: "Date",
      dataIndex: "date",
      sorter: (a, b) => a.date.length - b.date.length,
    },

    {
      title: "Projects",
      dataIndex: "project",
      sorter: (a, b) => a.project.length - b.project.length,
    },

    {
      title: "Assigned Hours",
      dataIndex: "remaining_hours",
      sorter: (a, b) => a.remaining_hours.localeCompare(b.remaining_hours),
    },

    {
      title: "Hours",
      dataIndex: "total_hours",
      sorter: (a, b) => a.hours.length - b.hours.length,
    },
    {
      title: "Description",
      dataIndex: "description",
      render: (text) => (
        <span className="d-none d-sm-table-cell col-md-4">{text}</span>
      ),
      sorter: (a, b) => a.description.length - b.description.length,
    },
    {
      title: "Action",

      render: () => (
        <div className="dropdown dropdown-action text-end">
          <Link
            to="#"
            className="action-icon dropdown-toggle"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            <i className="material-icons">more_vert</i>
          </Link>
          <div className="dropdown-menu dropdown-menu-right">
            <Link
              className="dropdown-item"
              to="#"
              data-bs-toggle="modal"
              data-bs-target="#edit_todaywork"
            >
              <i className="fa fa-pencil m-r-5" /> Edit
            </Link>
            <Link
              className="dropdown-item"
              to="#"
              data-bs-toggle="modal"
              data-bs-target="#delete"
            >
              <i className="fa fa-trash m-r-5" /> Delete
            </Link>
          </div>
        </div>
      ),
      sorter: (a, b) => a.length - b.length,
    },
  ];

  return (
    <>
      <div className="page-wrapper">
        {/* Page Content */}
        <div className="content container-fluid">
          {/* Page Header */}
          <Breadcrumbs
            maintitle="Time Sheet"
            title="Dashboard"
            subtitle="Time Sheet"
            modal="#add_todaywork"
            name="Add Today Work"
          />
          {/* /Page Header */}
          <div className="row">
            <div className="col-md-12">
              <div className="table-responsive">
                <SearchBox />
                <Table
                  columns={columns}
                  dataSource={timesheets}
                  className="table-striped"
                  rowKey={(record) => record.id}
                />
              </div>
            </div>
          </div>
        </div>
        {/* /Page Content */}
      </div>
      <AddTimeSheetModelPopup />
      <DeleteModal Name="Delete Work Details" />
    </>
  );
};

export default TimeSheet;
