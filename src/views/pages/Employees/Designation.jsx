import React, { useEffect, useState } from "react";
import axios from "axios";
import { Table } from "antd";
import { Link } from "react-router-dom";
import Breadcrumbs from "../../../components/Breadcrumbs";
import DeleteModal from "../../../components/modelpopup/DeleteModal";
import AddDesingnationModelPopup from "../../../components/modelpopup/AddDesingnationModelPopup";
import SearchBox from "../../../components/SearchBox";
import { base_url } from "../../../base_urls";

const Designation = () => {
  const [designations, setDesignations] = useState([]);
  const [selectedDesignations, setSelectedDesignations] = useState(null);
 
  const getAllDesignations = async () => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_BACKEND_API}/employees/designations/`
      );
      if (response?.data) {
        setDesignations(response.data);
      } else {
        setDesignations([]);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAllDesignations();
  }, []);
  const handleEditClick = (department) => {
    setSelectedDesignations(department);
  };

  const designationElements = designations.map((designation, index) => ({
    key: index,
    id: designation.designation_id,
    department: designation.department,
    designation: designation.designation_name,
  }));
  const columns = [
    {
      title: "#",
      dataIndex: "id",
      sorter: (a, b) => a.id.length - b.id.length,
      width: "10%",
    },
    {
      title: "Department",
      dataIndex: "department",
      sorter: (a, b) => a.department.length - b.department.length,
      width: "40%",
    },
    {
      title: "Designation",
      dataIndex: "designation",
      sorter: (a, b) => a.designation.length - b.designation.length,
      width: "40%",
    },
    {
      title: "Action",
      className: "text-end",
      render: (_, record) => (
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
              data-bs-target="#edit_designation"
              onClick={() => handleEditClick(record)}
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
      width: "10%",
    },
  ];
  return (
    <div>
      <div className="page-wrapper">
        <div className="content container-fluid">
          <Breadcrumbs
            maintitle="Designations"
            title="Dashboard"
            subtitle="Designations"
            modal="#add_designation"
            name="Add  Designation"
          />
          <div className="row">
            <div className="col-md-12">
              <div className="table-responsive">
                <SearchBox />
                <Table
                  columns={columns}
                  dataSource={
                    designationElements?.length > 0 ? designationElements : []
                  }
                  className="table-striped"
                  rowKey={(record) => record.id}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <AddDesingnationModelPopup
        refreshDesignation={getAllDesignations}
        selectedDesignation={selectedDesignations}
        setSelectedDesignation={setSelectedDesignations}
      />
      <DeleteModal Name="Delete Designation" />
    </div>
  );
};

export default Designation;
