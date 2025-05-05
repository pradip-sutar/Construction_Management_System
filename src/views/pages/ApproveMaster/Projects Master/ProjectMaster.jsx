import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Breadcrumbs from "../../../../components/Breadcrumbs";
import SearchBox from "../../../../components/SearchBox";
import DeleteModal from "../../../../components/modelpopup/DeleteModal";
import ProjectModelPopup from "../../../../components/modelpopup/ProjectModelMasterPopup";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import moment from "moment";
import "bootstrap/dist/css/bootstrap.min.css";

const ProjectMaster = () => {
  const [projectsData, setProjectsData] = useState([
    {
      id: "PRJ001",
      title: "Office Management",
      openTasks: 1,
      completedTasks: 9,
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry...",
      deadline: "2023-04-17",
      projectLeader: "Jeffery Lalor",
      teamMembers: ["John Doe", "Richard Miles", "John Smith", "Mike Litorus"],
      progress: 40,
    },
    {
      id: "PRJ002",
      title: "Project Managements",
      openTasks: 2,
      completedTasks: 5,
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry...",
      deadline: "2023-04-17",
      projectLeader: "Jeffery Lalor",
      teamMembers: ["John Doe", "Richard Miles", "John Smith", "Mike Litorus"],
      progress: 50,
    },
    {
      id: "PRJ003",
      title: "Video Calling App",
      openTasks: 3,
      completedTasks: 3,
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry...",
      deadline: "2023-04-17",
      projectLeader: "Jeffery Lalor",
      teamMembers: ["John Doe", "Richard Miles", "John Smith", "Mike Litorus"],
      progress: 30,
    },
    {
      id: "PRJ004",
      title: "Hospital Administration",
      openTasks: 12,
      completedTasks: 4,
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry...",
      deadline: "2023-04-17",
      projectLeader: "Jeffery Lalor",
      teamMembers: ["John Doe", "Richard Miles", "John Smith", "Mike Litorus"],
      progress: 20,
    },
  ]);

  const statsData = [
    { id: 1, title: "Total Assign Project", value: 23 },
    { id: 2, title: "Completed Projects", value: 12 },
    { id: 3, title: "Running Projects", value: 11 },
  ];

  const [filteredData, setFilteredData] = useState(null);
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [filterTitle, setFilterTitle] = useState("");
  const [filterProjectLeader, setFilterProjectLeader] = useState("");
  const [filterDateRange, setFilterDateRange] = useState([null, null]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });
  const [viewMode, setViewMode] = useState("card");
  const [editForm, setEditForm] = useState({ title: "", deadline: "" });

  // References for Bootstrap modals
  const filterModalRef = useRef(null);
  const editModalRef = useRef(null);

  // Initialize Bootstrap modals
  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle.min.js").then(() => {
      const filterModalElement = document.getElementById("filterModal");
      const editModalElement = document.getElementById("editModal");
      if (filterModalElement) {
        filterModalRef.current = new window.bootstrap.Modal(filterModalElement, {
          backdrop: "static",
          keyboard: false,
        });
      }
      if (editModalElement) {
        editModalRef.current = new window.bootstrap.Modal(editModalElement, {
          backdrop: "static",
          keyboard: false,
        });
      }
    });

    return () => {
      if (filterModalRef.current) filterModalRef.current.dispose();
      if (editModalRef.current) editModalRef.current.dispose();
    };
  }, []);

  // Control modal visibility
  useEffect(() => {
    if (filterModalRef.current) {
      if (isFilterModalVisible) {
        filterModalRef.current.show();
      } else {
        filterModalRef.current.hide();
      }
    }
    if (editModalRef.current) {
      if (isEditModalVisible) {
        editModalRef.current.show();
      } else {
        editModalRef.current.hide();
      }
    }
  }, [isFilterModalVisible, isEditModalVisible]);

  const showFilterModal = () => {
    setIsFilterModalVisible(true);
  };

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    const filtered = projectsData.filter((item) => {
      const titleMatch = filterTitle
        ? item.title.toLowerCase().includes(filterTitle.toLowerCase())
        : true;
      const leaderMatch = filterProjectLeader
        ? item.projectLeader.toLowerCase().includes(filterProjectLeader.toLowerCase())
        : true;
      const dateMatch =
        filterDateRange[0] && filterDateRange[1]
          ? moment(item.deadline).isBetween(
              moment(filterDateRange[0]),
              moment(filterDateRange[1]),
              "day",
              "[]"
            )
          : true;
      return titleMatch && leaderMatch && dateMatch;
    });
    setFilteredData(filtered);
    setIsFilterModalVisible(false);
  };

  const handleFilterCancel = () => {
    setIsFilterModalVisible(false);
  };

  const handleResetFilters = () => {
    setFilterTitle("");
    setFilterProjectLeader("");
    setFilterDateRange([null, null]);
    setFilteredData(null);
    setIsFilterModalVisible(false);
  };

  const showEditModal = (project) => {
    setSelectedProject(project);
    setEditForm({
      title: project.title,
      deadline: project.deadline,
    });
    setIsEditModalVisible(true);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    const updatedProjects = projectsData.map((project) =>
      project.id === selectedProject.id
        ? { ...project, title: editForm.title, deadline: editForm.deadline }
        : project
    );
    setProjectsData(updatedProjects);
    if (filteredData) {
      const updatedFilteredData = filteredData.map((project) =>
        project.id === selectedProject.id
          ? { ...project, title: editForm.title, deadline: editForm.deadline }
          : project
      );
      setFilteredData(updatedFilteredData);
    }
    setIsEditModalVisible(false);
    setSelectedProject(null);
    setEditForm({ title: "", deadline: "" });
  };

  const handleEditCancel = () => {
    setIsEditModalVisible(false);
    setSelectedProject(null);
    setEditForm({ title: "", deadline: "" });
  };

  const handleSearch = (value) => {
    const filtered = projectsData.filter(
      (item) =>
        item.title.toLowerCase().includes(value.toLowerCase()) ||
        item.projectLeader.toLowerCase().includes(value.toLowerCase()) ||
        item.teamMembers.some((member) => member.toLowerCase().includes(value.toLowerCase()))
    );
    setFilteredData(filtered);
  };

  const requestSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const sortedData = () => {
    const data = filteredData || projectsData;
    if (!sortConfig.key) return data;
    return [...data].sort((a, b) => {
      if (sortConfig.key === "index") {
        return sortConfig.direction === "asc" ? 1 : -1;
      }
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];
      if (sortConfig.key === "deadline") {
        return sortConfig.direction === "asc"
          ? moment(aValue).unix() - moment(bValue).unix()
          : moment(bValue).unix() - moment(aValue).unix();
      }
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
            width: 100%;
            overflow-x: auto;
          }
          .table-scroll-container {
            max-height: 500px;
            width: 100%;
            overflow-x: auto;
            overflow-y: auto;
            position: relative;
          }
          .table {
            width: 100%;
            min-width: 1200px; /* Add this to ensure the table has a minimum width */
            border-collapse: separate;
            border-spacing: 0;
            border-radius: 10px;
            overflow: hidden;
            table-layout: fixed;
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
            text-align: center;
            overflow-wrap: break-word;
            white-space: normal;
          }
          .table tbody td {
            padding: 14px 16px;
            font-size: 0.95rem;
            color: #333;
            transition: background 0.2s ease;
            border-bottom: 1px solid #e9ecef;
            text-align: center;
            overflow-wrap: break-word;
            white-space: normal;
          }
          .table tbody tr:hover td {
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
          .btn-outline-primary, .btn-outline-danger {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 32px;
            height: 32px;
            padding: 0;
            margin: 0 4px;
          }
          .filter-btn, .view-toggle {
            background: #28a745;
            border: none;
            color: white;
            padding: 8px 16px;
            border-radius: 6px;
            font-size: 0.9rem;
            transition: background 0.3s ease;
            margin-left: 10px;
          }
          .filter-btn:hover, .view-toggle:hover {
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
          .form-control, .form-select {
            font-size: 0.95rem;
            border-radius: 6px;
          }
          .form-label {
            font-weight: 500;
            color: #333;
            margin-bottom: 0.5rem;
          }
          .project-card {
            border: none;
            overflow: hidden;
            border-radius: 20px;
            min-height: 450px;
            box-shadow: 0 0 12px 0 rgba(0, 0, 0, 0.2);
            transition: all 0.5s ease;
            background-size: 120%;
            background-repeat: no-repeat;
            background-position: center;
            cursor: pointer;
            border-left: 5px solid #4c7cf3;
            background: linear-gradient(90deg, rgba(8, 185, 255, 1) 0%, rgba(46, 242, 190, 1) 77%);
          }
          .project-card:hover {
            box-shadow: 0 0 5px -2px rgba(0, 0, 0, 0.3);
            background-size: 130%;
            transform: scale(1.05);
          }
          .card-overlay {
            background: linear-gradient(0deg, rgb(255, 255, 255), rgb(255, 255, 255));
            transition: all 0.8s ease;
            height: 100%;
            display: flex;
            flex-direction: column;
          }
          .project-card:hover .card-overlay {
            background: linear-gradient(0deg, rgba(255, 255, 255, 0.86), rgb(11, 181, 233));
          }
          .card-body {
            transform: scale(1);
            transition: all 0.5s ease;
            flex: 1;
            transform-origin: center;
            padding: 15px;
          }
          .project-card:hover .card-body {
            transform: scale(0.95);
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
          .avatar {
            width: 30px;
            height: 30px;
            font-size: 10px;
            line-height: 30px;
            text-align: center;
          }
          .team-members {
            list-style: none;
            padding: 0;
            display: flex;
            flex-wrap: wrap;
            gap: 5px;
          }
          .progress-xs {
            height: 6px;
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
          .progress {
            width: 150px;
            margin: 0 auto;
          }
        `}
      </style>
      <div className="content container-fluid">
        <Breadcrumbs
          maintitle="Projects Master"
          title="Approve Master"
          subtitle="Projects Master"
          modal="#create_project"
          name="Create Project"
        />

        <div className="row justify-content-center mb-4">
          {statsData.map((stat) => (
            <div className="col-md-3 col-sm-4 mb-4" key={stat.id}>
              <div className="dashboard-card p-4 text-center">
                <h3 className="text-primary mb-2">
                  <b>{stat.value}</b>
                </h3>
                <p className="mb-0 fw-semibold text-dark">{stat.title}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="row mb-3">
          <div className="col-md-12 d-flex justify-content-between align-items-center">
            <SearchBox onSearch={handleSearch} />
            <div>
              <button className="filter-btn" data-bs-toggle="modal" data-bs-target="#filterModal">
                <i className="fa fa-filter mr-1" /> Filter
              </button>
              <button
                className="view-toggle"
                onClick={() => setViewMode(viewMode === "card" ? "table" : "card")}
              >
                {viewMode === "card" ? "Table View" : "Card View"}
              </button>
            </div>
          </div>
        </div>

        {viewMode === "card" ? (
          <div className="row">
            {sortedData().map((project) => (
              <div className="col-lg-4 col-sm-6 col-md-4 col-xl-3 d-flex" key={project.id}>
                <div className="card w-100 project-card">
                  <div className="card-img-overlay card-overlay">
                    <div className="card-body">
                      <div className="dropdown dropdown-action profile-action">
                        <Link
                          to="#"
                          className="action-icon dropdown-toggle text-warning"
                          data-bs-toggle="dropdown"
                          aria-expanded="false"
                        >
                          <i className="material-icons">more_vert</i>
                        </Link>
                        <div className="dropdown-menu dropdown-menu-right">
                          <Link
                            className="dropdown-item"
                            to="#"
                            onClick={() => showEditModal(project)}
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
                      <h4 className="project-title text-light">
                        <Link to="/project-view-master" className="fw-bold">
                          {project.title}
                        </Link>
                      </h4>
                      <small className="block text-ellipsis m-b-15">
                        <span className="text-lg fw-bold">{project.openTasks}</span>{" "}
                        <span>open tasks, </span>
                        <span className="text-lg fw-bold">{project.completedTasks}</span>{" "}
                        <span>tasks completed</span>
                      </small>
                      <p>{project.description}</p>
                      <div className="pro-deadline m-b-15">
                        <div className="sub-title">Deadline:</div>
                        <div className="text-muted">{project.deadline}</div>
                      </div>
                      <div className="project-members m-b-15">
                        <div>Project Leader :</div>
                        <ul className="team-members">
                          <li>
                            <div className="avatar rounded-circle bg-warning text-dark fw-bold d-flex align-items-center justify-content-center">
                              {project.projectLeader.substring(0, 2)}
                            </div>
                          </li>
                        </ul>
                      </div>
                      <div className="project-members m-b-15">
                        <div>Team :</div>
                        <ul className="team-members">
                          {project.teamMembers.map((member, index) => (
                            <li key={index}>
                              <div className="avatar rounded-circle bg-warning text-dark fw-bold d-flex align-items-center justify-content-center">
                                {member.substring(0, 2)}
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <p className="m-b-5">
                        Progress <span className="text-success float-end">{project.progress}%</span>
                      </p>
                      <div className="progress progress-xs mb-0">
                        <div
                          className="progress-bar bg-success"
                          role="progressbar"
                          data-bs-toggle="tooltip"
                          title={`${project.progress}%`}
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="row">
            <div className="col-md-12">
              <div className="table-responsive rounded">
                <div className="container-fluid">
                  <div className="table-scroll-container">
                    <table className="table table-striped">
                      <thead>
                        <tr>
                          <th style={{ whiteSpace: "nowrap" }}  onClick={() => requestSort("index")}>Sr No</th>
                          <th style={{ whiteSpace: "nowrap" }}  onClick={() => requestSort("id")}>ID</th>
                          <th style={{ whiteSpace: "nowrap" }}  onClick={() => requestSort("title")}>Title</th>
                          <th style={{ whiteSpace: "nowrap" }}  onClick={() => requestSort("openTasks")}>Open Tasks</th>
                          <th style={{ whiteSpace: "nowrap" }}  onClick={() => requestSort("completedTasks")}>Completed </th>
                          <th style={{ whiteSpace: "nowrap" }}  onClick={() => requestSort("deadline")}>Deadline</th>
                          <th style={{ whiteSpace: "nowrap" }}  onClick={() => requestSort("projectLeader")}> Leader</th>
                          <th style={{ whiteSpace: "nowrap" }} > Members</th>
                          <th style={{ whiteSpace: "nowrap" }}  onClick={() => requestSort("progress")}>Progress</th>
                          <th style={{ whiteSpace: "nowrap" }}  className="action-column">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {sortedData().length > 0 ? (
                          sortedData().map((project, index) => (
                            <tr key={project.id}>
                              <td>{index + 1}</td>
                              <td>{project.id}</td>
                              <td>
                                <Link to="/project-view-master">{project.title}</Link>
                              </td>
                              <td>{project.openTasks}</td>
                              <td>{project.completedTasks}</td>
                              <td>{project.deadline}</td>
                              <td>{project.projectLeader}</td>
                              <td>{project.teamMembers.join(", ")}</td>
                              <td>
                                <div>
                                  <span>{project.progress}%</span>
                                  <div className="progress progress-xs mb-0">
                                    <div
                                      className="progress-bar bg-success"
                                      role="progressbar"
                                      style={{ width: `${project.progress}%` }}
                                    />
                                  </div>
                                </div>
                              </td>
                              <td className="action-column">
                                <div className="d-flex justify-content-center">
                                  <Link
                                     to="#"
                                     className="action-icon text-primary btn btn-sm btn-outline-primary"
                                     data-bs-toggle="modal"
                                     data-bs-target="#create_project"
                                     title="Edit Project"
                                  >
                                    <i className="fa fa-edit" />
                                  </Link>
                                  <Link
                                    to="#"
                                    className="action-icon text-danger btn btn-sm btn-outline-danger"
                                    data-bs-toggle="modal"
                                    data-bs-target="#delete"
                                    title="Delete Project"
                                  >
                                    <i className="fa fa-trash" />
                                  </Link>
                                </div>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan={10} className="text-center">
                              No projects found
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <ProjectModelPopup />
        <DeleteModal Name="Delete Project" />

        {/* Filter Modal */}
        <div
          className="modal fade"
          id="filterModal"
          tabIndex="-1"
          aria-labelledby="filterModalLabel"
          aria-hidden="true"
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title" id="filterModalLabel">
                  Filter Projects
                </h5>
                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <div className="modal-body">
                <form onSubmit={handleFilterSubmit}>
                  <div className="form-group">
                    <label className="form-label">Project Title</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter project title"
                      value={filterTitle}
                      onChange={(e) => setFilterTitle(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Project Leader</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter project leader name"
                      value={filterProjectLeader}
                      onChange={(e) => setFilterProjectLeader(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Deadline Range</label>
                    <div className="d-flex">
                      <DatePicker
                        selected={filterDateRange[0]}
                        onChange={(date) => setFilterDateRange([date, filterDateRange[1]])}
                        selectsStart
                        startDate={filterDateRange[0]}
                        endDate={filterDateRange[1]}
                        className="form-control"
                        placeholderText="Start Date"
                        dateFormat="yyyy-MM-dd"
                      />
                      <DatePicker
                        selected={filterDateRange[1]}
                        onChange={(date) => setFilterDateRange([filterDateRange[0], date])}
                        selectsEnd
                        startDate={filterDateRange[0]}
                        endDate={filterDateRange[1]}
                        minDate={filterDateRange[0]}
                        className="form-control ms-2"
                        placeholderText="End Date"
                        dateFormat="yyyy-MM-dd"
                      />
                    </div>
                  </div>
                  <div className="d-flex justify-content-end">
                    <button type="button" className="btn btn-secondary me-2" onClick={handleResetFilters}>
                      Reset
                    </button>
                    <button
                      type="button"
                      className="btn btn-light me-2"
                      data-bs-dismiss="modal"
                      onClick={handleFilterCancel}
                    >
                      Cancel
                    </button>
                    <button type="submit" className="btn btn-primary">
                      Apply
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectMaster;