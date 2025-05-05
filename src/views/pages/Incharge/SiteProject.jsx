
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import moment from 'moment';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import Breadcrumbs from '../../../components/Breadcrumbs';
import SearchBox from '../../../components/SearchBox';
import DeleteModal from '../../../components/modelpopup/DeleteModal';
import 'bootstrap/dist/css/bootstrap.min.css';

const SiteProject = () => {
    const [projectsData, setProjectsData] = useState([
        {
            id: 'PRJ001',
            title: 'Office Management',
            status: 'In Progress',
            createdDate: '2025-04-01',
        },
        {
            id: 'PRJ002',
            title: 'Project Management',
            status: 'Completed',
            createdDate: '2025-04-10',
        },
        {
            id: 'PRJ003',
            title: 'Video Calling App',
            status: 'Pending',
            createdDate: '2025-04-15',
        },
        {
            id: 'PRJ004',
            title: 'Hospital Administration',
            status: 'In Progress',
            createdDate: '2025-04-20',
        },
    ]);
    const [filteredData, setFilteredData] = useState(null);
    const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
    const [isEditModalVisible, setIsEditModalVisible] = useState(false);
    const [selectedProject, setSelectedProject] = useState(null);
    const [filterTitle, setFilterTitle] = useState('');
    const [filterStatus, setFilterStatus] = useState('');
    const [filterDateRange, setFilterDateRange] = useState([null, null]);
    const [sortConfig, setSortConfig] = useState({ key: null, direction: null });
    const [viewMode, setViewMode] = useState('card'); 
    const [editForm, setEditForm] = useState({ title: '', status: '', createdDate: '' });

    // References for Bootstrap modals
    const filterModalRef = useRef(null);
    const editModalRef = useRef(null);

    // Initialize Bootstrap modals
    useEffect(() => {
        import('bootstrap/dist/js/bootstrap.bundle.min.js').then(() => {
            const filterModalElement = document.getElementById('filterModal');
            const editModalElement = document.getElementById('editModal');
            if (filterModalElement) {
                filterModalRef.current = new window.bootstrap.Modal(filterModalElement, {
                    backdrop: 'static',
                    keyboard: false,
                });
            }
            if (editModalElement) {
                editModalRef.current = new window.bootstrap.Modal(editModalElement, {
                    backdrop: 'static',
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
            const titleMatch = filterTitle ? item.title.toLowerCase().includes(filterTitle.toLowerCase()) : true;
            const statusMatch = filterStatus ? item.status === filterStatus : true;
            const dateMatch =
                filterDateRange[0] && filterDateRange[1]
                    ? moment(item.createdDate).isBetween(moment(filterDateRange[0]), moment(filterDateRange[1]), 'day', '[]')
                    : true;
            return titleMatch && statusMatch && dateMatch;
        });
        setFilteredData(filtered);
        setIsFilterModalVisible(false);
    };

    const handleFilterCancel = () => {
        setIsFilterModalVisible(false);
    };

    const handleResetFilters = () => {
        setFilterTitle('');
        setFilterStatus('');
        setFilterDateRange([null, null]);
        setFilteredData(null);
        setIsFilterModalVisible(false);
    };

    const showEditModal = (project) => {
        setSelectedProject(project);
        setEditForm({
            title: project.title,
            status: project.status,
            createdDate: project.createdDate,
        });
        setIsEditModalVisible(true);
    };

    const handleEditSubmit = (e) => {
        e.preventDefault();
        const updatedProjects = projectsData.map((project) =>
            project.id === selectedProject.id
                ? {
                    ...project,
                    title: editForm.title,
                    status: editForm.status,
                    createdDate: editForm.createdDate,
                }
                : project
        );
        setProjectsData(updatedProjects);
        if (filteredData) {
            const updatedFilteredData = filteredData.map((project) =>
                project.id === selectedProject.id
                    ? {
                        ...project,
                        title: editForm.title,
                        status: editForm.status,
                        createdDate: editForm.createdDate,
                    }
                    : project
            );
            setFilteredData(updatedFilteredData);
        }
        setIsEditModalVisible(false);
        setSelectedProject(null);
        setEditForm({ title: '', status: '', createdDate: '' });
    };

    const handleEditCancel = () => {
        setIsEditModalVisible(false);
        setSelectedProject(null);
        setEditForm({ title: '', status: '', createdDate: '' });
    };

    const requestSort = (key) => {
        let direction = 'asc';
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    const sortedData = () => {
        const data = filteredData || projectsData;
        if (!sortConfig.key) return data;
        return [...data].sort((a, b) => {
            if (sortConfig.key === 'index') {
                return sortConfig.direction === 'asc' ? 1 : -1;
            }
            const aValue = a[sortConfig.key];
            const bValue = b[sortConfig.key];
            if (typeof aValue === 'string') {
                return sortConfig.direction === 'asc' ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
            }
            return sortConfig.direction === 'asc' ? aValue - bValue : bValue - aValue;
        });
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Completed':
                return 'badge bg-success';
            case 'In Progress':
                return 'badge bg-warning';
            case 'Pending':
                return 'badge bg-danger';
            default:
                return 'badge bg-secondary';
        }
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
          }
          .table-scroll-container {
            max-height: 500px;
            max-width: 100%;
            overflow-x: auto;
            overflow-y: auto;
            position: relative;
          }
          .table {
            width: 100%;
            border-collapse: separate;
            border-spacing: 0;
            border-radius: 10px;
            overflow: hidden;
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
          }
          .table tbody td {
            padding: 14px 16px;
            font-size: 0.95rem;
            color: #333;
            transition: background 0.2s ease;
            border-bottom: 1px solid #e9ecef;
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
          .btn-outline-danger,
          .btn-outline-primary {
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
            padding: 4px 10px;
            border-radius: 12px;
            font-size: 0.85rem;
            font-weight: 500;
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
          .form-control,
          .form-select {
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
            border-radius: 10px;
            min-height: 150px;
            box-shadow: 0 0 12px 0 rgba(0, 0, 0, 0.2);
            transition: all 0.3s ease;
            cursor: pointer;
            position: relative;
            overflow: hidden;
          }
          .project-card:hover {
            box-shadow: 0 0 20px 0 rgba(0, 0, 0, 0.3);
            transform: translateY(-5px);
          }
          .card-overlay {
            background: linear-gradient(0deg, rgba(255, 255, 255, 0.9), rgba(11, 181, 233, 0.7));
            height: 100%;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            transition: all 0.5s ease;
            position: relative;
          }
          .project-card:hover .card-overlay {
            background: linear-gradient(0deg, rgba(255, 255, 255, 0.95), rgba(11, 181, 233, 0.9));
          }
          .card-body {
            transition: all 0.3s ease;
          }
          .project-card:hover .card-body {
            transform: scale(1.05);
          }
          .action-buttons {
            position: absolute;
            top: 10px;
            right: 10px;
            display: none;
            transition: opacity 0.3s ease;
          }
          .project-card:hover .action-buttons {
            display: flex;
            opacity: 1;
          }
          .view-toggle {
            background: #007bff;
            color: white;
            border: none;
            padding: 8px 16px;
            border-radius: 6px;
            font-size: 0.9rem;
            transition: background 0.3s ease;
            margin-left: 10px;
          }
          .view-toggle:hover {
            background: #0056b3;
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
        `}
            </style>
            <div className="content container-fluid">
                <Breadcrumbs
                    maintitle="Site Projects"
                    title="Dashboard"
                    subtitle="Projects"
                    modal="#add_item"
                    name="Add Project"
                />

                <div className="row mb-3">
                    <div className="col-md-12 d-flex justify-content-between align-items-center">
                        <SearchBox />
                        <div>
                            <button className="filter-btn" data-bs-toggle="modal" data-bs-target="#filterModal">
                                <i className="fa fa-filter mr-1" /> Filter
                            </button>
                            <button
                                className="view-toggle"
                                onClick={() => setViewMode(viewMode === 'card' ? 'table' : 'card')}
                            >
                                {viewMode === 'card' ? 'Table View' : 'Card View'}
                            </button>
                        </div>
                    </div>
                </div>

                {viewMode === 'card' ? (
                    <div className="row">
                        {sortedData().map((project) => (
                            <div className="col-lg-4 col-sm-6 col-md-4 col-xl-3 d-flex" key={project.id}>
                                <div className="project-card w-100">
                                    <div className="card-overlay">
                                        <div className="card-body text-center">
                                            <h4 className="project-title text-dark mt-5 text-center">
                                                <Link to="/site-project-details" className="fw-bold d-inline-block">
                                                    {project.title}
                                                </Link>
                                            </h4>
                                            <span className={getStatusColor(project.status)}>{project.status}</span>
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
                                                    <th onClick={() => requestSort('index')}>Sr No</th>
                                                    <th onClick={() => requestSort('id')}>ID</th>
                                                    <th onClick={() => requestSort('title')}>Title</th>
                                                    <th onClick={() => requestSort('status')}>Status</th>
                                                    <th onClick={() => requestSort('createdDate')}>Created Date</th>
                                                    <th className="action-column">Action</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {sortedData().map((project, index) => (
                                                    <tr key={project.id}>
                                                        <td>{index + 1}</td>
                                                        <td>{project.id}</td>
                                                        <td>
                                                            <Link to="/site-project-details">{project.title}</Link>
                                                        </td>
                                                        <td>
                                                            <span className={getStatusColor(project.status)}>{project.status}</span>
                                                        </td>
                                                        <td>{project.createdDate}</td>
                                                        <td className="action-column">
                                                            <div className="d-flex justify-content-center">
                                                                <Link
                                                                    to="#"
                                                                    className="action-icon text-primary btn btn-sm btn-outline-primary"
                                                                    onClick={() => showEditModal(project)}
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
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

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
                                        <label className="form-label">Status</label>
                                        <select
                                            className="form-select"
                                            value={filterStatus}
                                            onChange={(e) => setFilterStatus(e.target.value)}
                                        >
                                            <option value="">Select status</option>
                                            <option value="In Progress">In Progress</option>
                                            <option value="Completed">Completed</option>
                                            <option value="Pending">Pending</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Created Date Range</label>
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

                {/* Edit Modal */}
                <div
                    className="modal fade"
                    id="editModal"
                    tabIndex="-1"
                    aria-labelledby="editModalLabel"
                    aria-hidden="true"
                >
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title" id="editModalLabel">
                                    Edit Project
                                </h5>
                                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                            </div>
                            <div className="modal-body">
                                {selectedProject && (
                                    <form onSubmit={handleEditSubmit}>
                                        <div className="form-group">
                                            <label className="form-label">Project Title</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={editForm.title}
                                                onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Status</label>
                                            <select
                                                className="form-select"
                                                value={editForm.status}
                                                onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                                                required
                                            >
                                                <option value="">Select status</option>
                                                <option value="In Progress">In Progress</option>
                                                <option value="Completed">Completed</option>
                                                <option value="Pending">Pending</option>
                                            </select>
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Created Date</label>
                                            <input
                                                type="date"
                                                className="form-control"
                                                value={editForm.createdDate}
                                                onChange={(e) => setEditForm({ ...editForm, createdDate: e.target.value })}
                                                required
                                            />
                                        </div>
                                        <div className="d-flex justify-content-end">
                                            <button
                                                type="button"
                                                className="btn btn-light me-2"
                                                data-bs-dismiss="modal"
                                                onClick={handleEditCancel}
                                            >
                                                Cancel
                                            </button>
                                            <button type="submit" className="btn btn-primary">
                                                Save Changes
                                            </button>
                                        </div>
                                    </form>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                <DeleteModal Name="Delete Project" />
            </div>
        </div>
    );
};

export default SiteProject;