import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import Breadcrumbs from '../../../components/Breadcrumbs';
import SearchBox from '../../../components/SearchBox';
import DeleteModal from '../../../components/modelpopup/DeleteModal';
import 'bootstrap/dist/css/bootstrap.min.css';

const SiteProjectDetails = () => {
    const navigate = useNavigate();
    const [data, setData] = useState([
        {
            key: '1',
            projectName: 'Project Alpha',
            milestone: 'Foundation',
            subMilestone: 'Excavation',
            work: 'Excavation',
            workId: 'WID123',
            status: 'Ongoing',
            materials: [],
            machinery: [],
            manpower: { skilled: [], labor: [], contractor: '', category: '' },
            progress: { date: '', photo: '' },
        },
        {
            key: '2',
            projectName: 'Project Beta',
            milestone: 'Framing',
            subMilestone: 'Walls',
            work: 'Wall Construction',
            workId: 'WID124',
            status: 'Completed',
            materials: [],
            machinery: [],
            manpower: { skilled: [], labor: [], contractor: '', category: '' },
            progress: { date: '', photo: '' },
        },
    ]);
    const [filteredData, setFilteredData] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [modalType, setModalType] = useState('');
    const [selectedRecord, setSelectedRecord] = useState(null);
    const [isEditModalVisible, setIsEditModalVisible] = useState(false);
    const [isAddLaborModalVisible, setIsAddLaborModalVisible] = useState(false);
    const [materialFields, setMaterialFields] = useState([{ key: Date.now(), date: '', material: '', quantity: '' }]);
    const [editForm, setEditForm] = useState({
        projectName: '',
        milestone: '',
        subMilestone: '',
        work: '',
        workId: '',
        status: '',
    });
    const [newLabor, setNewLabor] = useState({
        name: '',
        department: '',
        category: '',
        aadhar: '',
        phoneNo: '',
        inTime: null,
        outTime: null,
    });
    const [filterProjectName, setFilterProjectName] = useState('');
    const [filterStatus, setFilterStatus] = useState('');
    const [filterDateRange, setFilterDateRange] = useState([null, null]);
    const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

    // References for Bootstrap modals
    const actionModalRef = useRef(null);
    const filterModalRef = useRef(null);
    const editModalRef = useRef(null);
    const addLaborModalRef = useRef(null);

    // Initialize Bootstrap modals
    useEffect(() => {
        let mounted = true;

        import('bootstrap/dist/js/bootstrap.bundle.min.js')
            .then((bootstrap) => {
                if (mounted) {
                    const actionModalElement = document.getElementById('actionModal');
                    const filterModalElement = document.getElementById('filterModal');
                    const editModalElement = document.getElementById('editModal');
                    const addLaborModalElement = document.getElementById('addLaborModal');

                    if (actionModalElement && !actionModalRef.current) {
                        actionModalRef.current = new bootstrap.Modal(actionModalElement, {
                            backdrop: 'static',
                            keyboard: false,
                        });
                    }
                    if (filterModalElement && !filterModalRef.current) {
                        filterModalRef.current = new bootstrap.Modal(filterModalElement, {
                            backdrop: 'static',
                            keyboard: false,
                        });
                    }
                    if (editModalElement && !editModalRef.current) {
                        editModalRef.current = new bootstrap.Modal(editModalElement, {
                            backdrop: 'static',
                            keyboard: false,
                        });
                    }
                    if (addLaborModalElement && !addLaborModalRef.current) {
                        addLaborModalRef.current = new bootstrap.Modal(addLaborModalElement, {
                            backdrop: 'static',
                            keyboard: false,
                        });
                    }
                }
            })
            .catch((err) => {
                console.error('Failed to load Bootstrap JS:', err);
            });

        return () => {
            mounted = false;
            if (actionModalRef.current) {
                actionModalRef.current.dispose();
                actionModalRef.current = null;
            }
            if (filterModalRef.current) {
                filterModalRef.current.dispose();
                filterModalRef.current = null;
            }
            if (editModalRef.current) {
                editModalRef.current.dispose();
                editModalRef.current = null;
            }
            if (addLaborModalRef.current) {
                addLaborModalRef.current.dispose();
                addLaborModalRef.current = null;
            }
        };
    }, []);

    // Control modal visibility
    useEffect(() => {
        if (actionModalRef.current) {
            if (modalOpen) {
                actionModalRef.current.show();
            } else {
                actionModalRef.current.hide();
            }
        }

        if (filterModalRef.current) {
            if (filterProjectName || filterStatus || filterDateRange[0]) {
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

        if (addLaborModalRef.current) {
            if (isAddLaborModalVisible) {
                addLaborModalRef.current.show();
            } else {
                addLaborModalRef.current.hide();
            }
        }
    }, [modalOpen, isEditModalVisible, isAddLaborModalVisible, filterProjectName, filterStatus, filterDateRange]);

    const openModal = (type, record) => {
        setModalType(type);
        setSelectedRecord(record);
        setMaterialFields([{ key: Date.now(), date: '', material: '', quantity: '' }]);
        setModalOpen(true);
    };

    const handleModalOk = (e) => {
        e.preventDefault();
        if (modalType === 'Material') {
            const invalid = materialFields.some((field) => !field.date || !field.material || !field.quantity);
            if (invalid) {
                alert('Please fill all material fields.');
                return;
            }
        } else if (modalType === 'Manpower') {
            const { date, contractor, category, skilled, labor } = e.target.elements;
            if (!date.value || !contractor.value || !category.value || !skilled.value || !labor.value) {
                alert('Please fill all manpower fields.');
                return;
            }
        } else if (modalType === 'Progress') {
            const { description, photo } = e.target.elements;
            if (!description.value || !photo.files.length) {
                alert('Please fill all progress fields.');
                return;
            }
        } else if (modalType === 'Machinery') {
            const { machineName, inReading, outReading, inTime, outTime, runningStart, runningEnd, photo } = e.target.elements;
            if (!machineName.value || !inReading.value || !outReading.value || !inTime.value || !outTime.value || !runningStart.value || !runningEnd.value || !photo.files.length) {
                alert('Please fill all machinery fields.');
                return;
            }
        }

        const updatedData = data.map((item) =>
            item.key === selectedRecord.key
                ? {
                    ...item,
                    [modalType.toLowerCase()]:
                        modalType === 'Material'
                            ? materialFields.map((field) => ({
                                date: field.date,
                                material: field.material,
                                quantity: parseFloat(field.quantity),
                            }))
                            : modalType === 'Manpower'
                                ? {
                                    date: e.target.elements.date.value,
                                    contractor: e.target.elements.contractor.value,
                                    category: e.target.elements.category.value,
                                    skilled: item.manpower.skilled,
                                    labor: item.manpower.labor,
                                }
                                : modalType === 'Progress'
                                    ? { date: e.target.elements.date.value, photo: 'uploaded_photo_url' }
                                    : modalType === 'Machinery'
                                        ? [{
                                            machineName: e.target.elements.machineName.value,
                                            inReading: parseFloat(e.target.elements.inReading.value),
                                            outReading: parseFloat(e.target.elements.outReading.value),
                                            inTime: e.target.elements.inTime.value,
                                            outTime: e.target.elements.outTime.value,
                                            running: {
                                                start: parseFloat(e.target.elements.runningStart.value),
                                                end: parseFloat(e.target.elements.runningEnd.value),
                                            },
                                            photo: 'uploaded_photo_url',
                                        }]
                                        : item[modalType.toLowerCase()],
                }
                : item
        );
        setData(updatedData);
        if (filteredData) {
            const updatedFilteredData = filteredData.map((item) =>
                item.key === selectedRecord.key
                    ? {
                        ...item,
                        [modalType.toLowerCase()]:
                            modalType === 'Material'
                                ? materialFields.map((field) => ({
                                    date: field.date,
                                    material: field.material,
                                    quantity: parseFloat(field.quantity),
                                }))
                                : modalType === 'Manpower'
                                    ? {
                                        date: e.target.elements.date.value,
                                        contractor: e.target.elements.contractor.value,
                                        category: e.target.elements.category.value,
                                        skilled: item.manpower.skilled,
                                        labor: item.manpower.labor,
                                    }
                                    : modalType === 'Progress'
                                        ? { date: e.target.elements.date.value, photo: 'uploaded_photo_url' }
                                        : modalType === 'Machinery'
                                            ? [{
                                                machineName: e.target.elements.machineName.value,
                                                inReading: parseFloat(e.target.elements.inReading.value),
                                                outReading: parseFloat(e.target.elements.outReading.value),
                                                inTime: e.target.elements.inTime.value,
                                                outTime: e.target.elements.outTime.value,
                                                running: {
                                                    start: parseFloat(e.target.elements.runningStart.value),
                                                    end: parseFloat(e.target.elements.runningEnd.value),
                                                },
                                                photo: 'uploaded_photo_url',
                                            }]
                                            : item[modalType.toLowerCase()],
                    }
                    : item
            );
            setFilteredData(updatedFilteredData);
        }
        setModalOpen(false);
        setSelectedRecord(null);
        setMaterialFields([{ key: Date.now(), date: '', material: '', quantity: '' }]);
    };

    const handleAddLaborOk = (e) => {
        e.preventDefault();
        const { name, department, category, aadhar, phoneNo } = newLabor;
        if (!name || !department || !category || !aadhar || !phoneNo || !newLabor.inTime || !newLabor.outTime) {
            alert('Please fill all labor fields.');
            return;
        }

        const laborData = {
            name,
            department,
            category,
            aadhar,
            phoneNo,
            inTime: newLabor.inTime.toISOString(),
            outTime: newLabor.outTime.toISOString(),
        };

        const updatedData = data.map((item) =>
            item.key === selectedRecord.key
                ? {
                    ...item,
                    manpower: {
                        ...item.manpower,
                        [category.toLowerCase() === 'skilled' ? 'skilled' : 'labor']: [
                            ...item.manpower[category.toLowerCase() === 'skilled' ? 'skilled' : 'labor'],
                            laborData,
                        ],
                    },
                }
                : item
        );
        setData(updatedData);
        if (filteredData) {
            const updatedFilteredData = filteredData.map((item) =>
                item.key === selectedRecord.key
                    ? {
                        ...item,
                        manpower: {
                            ...item.manpower,
                            [category.toLowerCase() === 'skilled' ? 'skilled' : 'labor']: [
                                ...item.manpower[category.toLowerCase() === 'skilled' ? 'skilled' : 'labor'],
                                laborData,
                            ],
                        },
                    }
                    : item
            );
            setFilteredData(updatedFilteredData);
        }
        setIsAddLaborModalVisible(false);
        setNewLabor({
            name: '',
            department: '',
            category: '',
            aadhar: '',
            phoneNo: '',
            inTime: null,
            outTime: null,
        });
    };

    const handleModalCancel = () => {
        setModalOpen(false);
        setIsAddLaborModalVisible(false);
        setSelectedRecord(null);
        setMaterialFields([{ key: Date.now(), date: '', material: '', quantity: '' }]);
        setNewLabor({
            name: '',
            department: '',
            category: '',
            aadhar: '',
            phoneNo: '',
            inTime: null,
            outTime: null,
        });
    };

    const addMaterialField = () => {
        setMaterialFields([...materialFields, { key: Date.now(), date: '', material: '', quantity: '' }]);
    };

    const removeMaterialField = (key) => {
        setMaterialFields(materialFields.filter((field) => field.key !== key));
    };

    const handleMaterialChange = (key, field, value) => {
        const updatedMaterials = materialFields.map((mat) =>
            mat.key === key ? { ...mat, [field]: value } : mat
        );
        setMaterialFields(updatedMaterials);
    };

    const showEditModal = (record) => {
        setSelectedRecord(record);
        setEditForm({
            projectName: record.projectName,
            milestone: record.milestone,
            subMilestone: record.subMilestone,
            work: record.work,
            workId: record.workId,
            status: record.status,
        });
        setIsEditModalVisible(true);
    };

    const handleEditSubmit = (e) => {
        e.preventDefault();
        const updatedData = data.map((item) =>
            item.key === selectedRecord.key
                ? {
                    ...item,
                    projectName: editForm.projectName,
                    milestone: editForm.milestone,
                    subMilestone: editForm.subMilestone,
                    work: editForm.work,
                    workId: editForm.workId,
                    status: editForm.status,
                }
                : item
        );
        setData(updatedData);
        if (filteredData) {
            const updatedFilteredData = filteredData.map((item) =>
                item.key === selectedRecord.key
                    ? {
                        ...item,
                        projectName: editForm.projectName,
                        milestone: editForm.milestone,
                        subMilestone: editForm.subMilestone,
                        work: editForm.work,
                        workId: editForm.workId,
                        status: editForm.status,
                    }
                    : item
            );
            setFilteredData(updatedFilteredData);
        }
        setIsEditModalVisible(false);
        setSelectedRecord(null);
        setEditForm({ projectName: '', milestone: '', subMilestone: '', work: '', workId: '', status: '' });
    };

    const handleEditCancel = () => {
        setIsEditModalVisible(false);
        setSelectedRecord(null);
        setEditForm({ projectName: '', milestone: '', subMilestone: '', work: '', workId: '', status: '' });
    };

    const handleFilterSubmit = (e) => {
        e.preventDefault();
        const filtered = data.filter((item) => {
            const projectNameMatch = filterProjectName
                ? item.projectName.toLowerCase().includes(filterProjectName.toLowerCase())
                : true;
            const statusMatch = filterStatus ? item.status === filterStatus : true;
            return projectNameMatch && statusMatch;
        });
        setFilteredData(filtered);
        setFilterProjectName('');
        setFilterStatus('');
        setFilterDateRange([null, null]);
    };

    const handleFilterCancel = () => {
        setFilterProjectName('');
        setFilterStatus('');
        setFilterDateRange([null, null]);
        setFilteredData(null);
    };

    const requestSort = (key) => {
        let direction = 'asc';
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    const sortedData = () => {
        const dataToSort = filteredData || data;
        if (!sortConfig.key) return dataToSort;
        return [...dataToSort].sort((a, b) => {
            if (sortConfig.key === 'slno') {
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
            case 'Ongoing':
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
          .material-row {
            display: flex;
            gap: 0.5rem;
            margin-bottom: 0.5rem;
            align-items: center;
          }
          .material-row input {
            flex: 1;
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
          .input-group .btn {
            z-index: 0;
          }
        `}
            </style>
            <div className="content container-fluid">
                <div className='col-md-12 d-flex justify-content-between align-items-center'>
                    <Breadcrumbs
                        maintitle="Site Project Details"
                        title="Dashboard"
                        subtitle="Project Details"
                        modal="#add_item"
                        name="Add Project Detail"
                    />
                    <div>
                        <div
                            onClick={() => navigate(-1)}
                            className="btn btn-primary btn-sm waves-effect waves-light text-center"
                            style={{ minWidth: '85px' }}
                        >
                            <i className="fa fa-arrow-left mr-1" /> Back
                        </div>
                    </div>
                </div>

                <div className="row mb-3">
                    <div className="col-md-12 d-flex justify-content-between align-items-center">
                        <SearchBox />
                        <button className="filter-btn" onClick={() => filterModalRef.current?.show()}>
                            <i className="fa fa-filter mr-1" /> Filter
                        </button>
                    </div>
                </div>

                <div className="row">
                    <div className="col-md-12">
                        <div className="table-responsive rounded">
                            <div className="container-fluid">
                                <div className="table-scroll-container">
                                    <table className="table table-striped">
                                        <thead>
                                            <tr>
                                                <th onClick={() => requestSort('slno')}>Sl No</th>
                                                <th onClick={() => requestSort('projectName')}>Project Name</th>
                                                <th onClick={() => requestSort('milestone')}>Milestone</th>
                                                <th onClick={() => requestSort('subMilestone')}>Sub Milestone</th>
                                                <th onClick={() => requestSort('work')}>Work</th>
                                                <th onClick={() => requestSort('workId')}>Work ID</th>
                                                <th>Material</th>
                                                <th>Machinery</th>
                                                <th>Manpower</th>
                                                <th>Progress</th>
                                                <th onClick={() => requestSort('status')}>Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {sortedData().map((record, index) => (
                                                <tr key={record.key}>
                                                    <td>{index + 1}</td>
                                                    <td>{record.projectName}</td>
                                                    <td>{record.milestone}</td>
                                                    <td>{record.subMilestone}</td>
                                                    <td>{record.work}</td>
                                                    <td>{record.workId}</td>
                                                    <td>
                                                        <button
                                                            className="btn btn-primary btn-sm"
                                                            onClick={() => openModal('Material', record)}
                                                        >
                                                            Update
                                                        </button>
                                                    </td>
                                                    <td>
                                                        <button
                                                            className="btn btn-primary btn-sm"
                                                            onClick={() => openModal('Machinery', record)}
                                                        >
                                                            Update
                                                        </button>
                                                    </td>
                                                    <td>
                                                        <button
                                                            className="btn btn-secondary btn-sm"
                                                            onClick={() => openModal('Manpower', record)}
                                                        >
                                                            Update
                                                        </button>
                                                    </td>
                                                    <td>
                                                        <button
                                                            className="btn btn-info btn-sm"
                                                            onClick={() => openModal('Progress', record)}
                                                        >
                                                            Update
                                                        </button>
                                                    </td>
                                                    <td>
                                                        <span className={getStatusColor(record.status)}>{record.status}</span>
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

                {/* Action Modal (Material/Machinery/Manpower/Progress) */}
                <div
                    className="modal fade"
                    id="actionModal"
                    tabIndex="-1"
                    aria-labelledby="actionModalLabel"
                    aria-hidden="true"
                >
                    <div className="modal-dialog modal-lg">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title" id="actionModalLabel">
                                    {modalType} - {selectedRecord?.projectName}
                                </h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={handleModalCancel}
                                    aria-label="Close"
                                ></button>
                            </div>
                            <div className="modal-body">
                                {modalType === 'Material' && (
                                    <form onSubmit={handleModalOk}>
                                        {materialFields.map((field, index) => (
                                            <div className="material-row" key={field.key}>
                                                <div className="form-group me-2">
                                                    <label className="form-label">Date <span className="text-danger">*</span></label>
                                                    <input
                                                        type="date"
                                                        className="form-control"
                                                        value={field.date}
                                                        onChange={(e) => handleMaterialChange(field.key, 'date', e.target.value)}
                                                        required
                                                    />
                                                </div>
                                                <div className="form-group me-2">
                                                    <label className="form-label">Material <span className="text-danger">*</span></label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        placeholder="Enter material name"
                                                        value={field.material}
                                                        onChange={(e) => handleMaterialChange(field.key, 'material', e.target.value)}
                                                        required
                                                    />
                                                </div>
                                                <div className="form-group me-2">
                                                    <label className="form-label">Quantity <span className="text-danger">*</span></label>
                                                    <input
                                                        type="number"
                                                        className="form-control"
                                                        placeholder="Enter quantity"
                                                        value={field.quantity}
                                                        onChange={(e) => handleMaterialChange(field.key, 'quantity', e.target.value)}
                                                        min="0"
                                                        step="0.01"
                                                        required
                                                    />
                                                </div>
                                                {materialFields.length > 1 && (
                                                    <button
                                                        type="button"
                                                        className="btn btn-danger btn-sm"
                                                        onClick={() => removeMaterialField(field.key)}
                                                    >
                                                        Remove
                                                    </button>
                                                )}
                                            </div>
                                        ))}
                                        <button type="button" className="btn btn-primary btn-sm mt-2" onClick={addMaterialField}>
                                            Add More
                                        </button>
                                        <div className="d-flex justify-content-end mt-3">
                                            <button
                                                type="button"
                                                className="btn btn-light me-2"
                                                onClick={handleModalCancel}
                                            >
                                                Cancel
                                            </button>
                                            <button type="submit" className="btn btn-primary">
                                                Submit
                                            </button>
                                        </div>
                                    </form>
                                )}

                                {modalType === 'Machinery' && (
                                    <form onSubmit={handleModalOk}>
                                        <div className="row">
                                            <div className="col-md-6 mb-3">
                                                <label className="form-label">
                                                    Machine Name <span className="text-danger">*</span>
                                                </label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    name="machineName"
                                                    placeholder="Enter machine name"
                                                    required
                                                />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label className="form-label">
                                                    In Reading <span className="text-danger">*</span>
                                                </label>
                                                <input
                                                    type="number"
                                                    className="form-control"
                                                    name="inReading"
                                                    placeholder="Enter in reading"
                                                    min="0"
                                                    step="0.01"
                                                    required
                                                />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label className="form-label">
                                                    Out Reading <span className="text-danger">*</span>
                                                </label>
                                                <input
                                                    type="number"
                                                    className="form-control"
                                                    name="outReading"
                                                    placeholder="Enter out reading"
                                                    min="0"
                                                    step="0.01"
                                                    required
                                                />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label className="form-label">
                                                    In Time <span className="text-danger">*</span>
                                                </label>
                                                <input
                                                    type="time"
                                                    className="form-control"
                                                    name="inTime"
                                                    required
                                                />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label className="form-label">
                                                    Out Time <span className="text-danger">*</span>
                                                </label>
                                                <input
                                                    type="time"
                                                    className="form-control"
                                                    name="outTime"
                                                    required
                                                />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label className="form-label">
                                                    Running Start (km) <span className="text-danger">*</span>
                                                </label>
                                                <input
                                                    type="number"
                                                    className="form-control"
                                                    name="runningStart"
                                                    placeholder="Enter start distance"
                                                    min="0"
                                                    step="0.01"
                                                    required
                                                />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label className="form-label">
                                                    Running End (km) <span className="text-danger">*</span>
                                                </label>
                                                <input
                                                    type="number"
                                                    className="form-control"
                                                    name="runningEnd"
                                                    placeholder="Enter end distance"
                                                    min="0"
                                                    step="0.01"
                                                    required
                                                />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label className="form-label">
                                                    Upload Photo <span className="text-danger">*</span>
                                                </label>
                                                <input
                                                    type="file"
                                                    className="form-control"
                                                    name="photo"
                                                    accept="image/*"
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div className="d-flex justify-content-end mt-3">
                                            <button type="button" className="btn btn-light me-2" onClick={handleModalCancel}>
                                                Cancel
                                            </button>
                                            <button type="submit" className="btn btn-primary">
                                                Submit
                                            </button>
                                        </div>
                                    </form>
                                )}

                                {modalType === 'Manpower' && (
                                    <form onSubmit={handleModalOk}>
                                        <div className="form-group">
                                            <label className="form-label">Date <span className="text-danger">*</span></label>
                                            <input type="date" className="form-control" name="date" required />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Contractor <span className="text-danger">*</span></label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                name="contractor"
                                                placeholder="Enter contractor name"
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">
                                                Category of Manpower <span className="text-danger">*</span>
                                            </label>
                                            <select className="form-control" name="category" required>
                                                <option value="">Select category</option>
                                                <option value="Electrician">Electrician</option>
                                                <option value="Plumber">Plumber</option>
                                                <option value="Carpenter">Carpenter</option>
                                                <option value="Mason">Mason</option>
                                                <option value="Painter">Painter</option>
                                                <option value="Helper">Helper</option>
                                            </select>
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">
                                                Skilled Workers <span className="text-danger">*</span>
                                            </label>
                                            <div className="input-group">
                                                <select
                                                    className="form-select"
                                                    name="skilled"
                                                    required
                                                >
                                                    <option value="">Select</option>
                                                    {selectedRecord?.manpower.skilled.map((worker, index) => (
                                                        <option key={index} value={worker.name}>{worker.name}</option>
                                                    ))}
                                                </select>
                                                <button
                                                    type="button"
                                                    className="btn btn-outline-primary"
                                                    onClick={() => setIsAddLaborModalVisible(true)}
                                                >
                                                    <i className="fa fa-plus"></i>
                                                </button>
                                            </div>
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">
                                                Labors <span className="text-danger">*</span>
                                            </label>
                                            <select
                                                className="form-select"
                                                name="labor"
                                                required
                                            >
                                                <option value="">Select</option>
                                                {selectedRecord?.manpower.labor.map((worker, index) => (
                                                    <option key={index} value={worker.name}>{worker.name}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="d-flex justify-content-end mt-3">
                                            <button
                                                type="button"
                                                className="btn btn-light me-2"
                                                onClick={handleModalCancel}
                                            >
                                                Cancel
                                            </button>
                                            <button type="submit" className="btn btn-primary">
                                                Submit
                                            </button>
                                        </div>
                                    </form>
                                )}

                                {modalType === 'Progress' && (
                                    <form onSubmit={handleModalOk}>
                                        <div className="form-group">
                                            <label className="form-label">Description <span className="text-danger">*</span></label>
                                            <input type="text" className="form-control" name="description" required />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Upload Picture <span className="text-danger">*</span></label>
                                            <input className="form-control" type="file" name="photo" accept="image/*" required />
                                        </div>
                                        <div className="d-flex justify-content-end mt-3">
                                            <button type="button" className="btn btn-primary me-2" onClick={handleModalCancel}>
                                                Continue
                                            </button>
                                            <button type="submit" className="btn btn-success">
                                                Complete
                                            </button>
                                        </div>
                                    </form>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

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
                                    Filter Project Details
                                </h5>
                                <button type="button" className="btn-close" onClick={handleFilterCancel} aria-label="Close"></button>
                            </div>
                            <div className="modal-body">
                                <form onSubmit={handleFilterSubmit}>
                                    <div className="form-group">
                                        <label className="form-label">Project Name</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Enter project name"
                                            value={filterProjectName}
                                            onChange={(e) => setFilterProjectName(e.target.value)}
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
                                            <option value="Ongoing">Ongoing</option>
                                            <option value="Completed">Completed</option>
                                            <option value="Pending">Pending</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Date Range</label>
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
                                        <button type="button" className="btn btn-secondary me-2" onClick={handleFilterCancel}>
                                            Reset
                                        </button>
                                        <button
                                            type="button"
                                            className="btn btn-light me-2"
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
                                    Edit Project Detail
                                </h5>
                                <button type="button" className="btn-close" onClick={handleEditCancel} aria-label="Close"></button>
                            </div>
                            <div className="modal-body">
                                {selectedRecord && (
                                    <form onSubmit={handleEditSubmit}>
                                        <div className="form-group">
                                            <label className="form-label">Project Name <span className="text-danger">*</span></label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={editForm.projectName}
                                                onChange={(e) => setEditForm({ ...editForm, projectName: e.target.value })}
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Milestone <span className="text-danger">*</span></label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={editForm.milestone}
                                                onChange={(e) => setEditForm({ ...editForm, milestone: e.target.value })}
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Sub Milestone <span className="text-danger">*</span></label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={editForm.subMilestone}
                                                onChange={(e) => setEditForm({ ...editForm, subMilestone: e.target.value })}
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Work <span className="text-danger">*</span></label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={editForm.work}
                                                onChange={(e) => setEditForm({ ...editForm, work: e.target.value })}
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Work ID <span className="text-danger">*</span></label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={editForm.workId}
                                                onChange={(e) => setEditForm({ ...editForm, workId: e.target.value })}
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Status <span className="text-danger">*</span></label>
                                            <select
                                                className="form-select"
                                                value={editForm.status}
                                                onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                                                required
                                            >
                                                <option value="">Select status</option>
                                                <option value="Ongoing">Ongoing</option>
                                                <option value="Completed">Completed</option>
                                                <option value="Pending">Pending</option>
                                            </select>
                                        </div>
                                        <div className="d-flex justify-content-end">
                                            <button
                                                type="button"
                                                className="btn btn-light me-2"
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

                {/* Add Labor Modal */}
                <div
                    className="modal fade"
                    id="addLaborModal"
                    tabIndex="-1"
                    aria-labelledby="addLaborModalLabel"
                    aria-hidden="true"
                >
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title" id="addLaborModalLabel">Add New Labor</h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={handleModalCancel}
                                    aria-label="Close"
                                ></button>
                            </div>
                            <div className="modal-body">
                                <form onSubmit={handleAddLaborOk}>
                                    <div className="form-group mb-3">
                                        <label className="form-label">Name <span className="text-danger">*</span></label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            name="name"
                                            value={newLabor.name}
                                            onChange={(e) => setNewLabor({ ...newLabor, name: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className="row">
                                        <div className="col-md-6 form-group mb-3">
                                            <label className="form-label">Department <span className="text-danger">*</span></label>
                                            <select
                                                className="form-select"
                                                name="department"
                                                value={newLabor.department}
                                                onChange={(e) => setNewLabor({ ...newLabor, department: e.target.value })}
                                                required
                                            >
                                                <option value="">Select department</option>
                                                <option value="Electrical">Electrical</option>
                                                <option value="Plumbing">Plumbing</option>
                                                <option value="Construction">Construction</option>
                                                <option value="Maintenance">Maintenance</option>
                                            </select>
                                        </div>
                                        <div className="col-md-6 form-group mb-3">
                                            <label className="form-label">Category <span className="text-danger">*</span></label>
                                            <select
                                                className="form-select"
                                                name="category"
                                                value={newLabor.category}
                                                onChange={(e) => setNewLabor({ ...newLabor, category: e.target.value })}
                                                required
                                            >
                                                <option value="">Select category</option>
                                                <option value="Skilled">Skilled</option>
                                                <option value="Unskilled">Unskilled</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-6 form-group mb-3">
                                            <label className="form-label">Aadhar <span className="text-danger">*</span></label>
                                            <input
                                                type="number"
                                                className="form-control"
                                                name="aadhar"
                                                value={newLabor.aadhar}
                                                onChange={(e) => setNewLabor({ ...newLabor, aadhar: e.target.value })}
                                                placeholder="XXXX-XXXX-XXXX"
                                                required
                                            />
                                        </div>
                                        <div className="col-md-6 form-group mb-3">
                                            <label className="form-label">Phone No <span className="text-danger">*</span></label>
                                            <input
                                                type="number"
                                                className="form-control"
                                                name="phoneNo"
                                                value={newLabor.phoneNo}
                                                onChange={(e) => setNewLabor({ ...newLabor, phoneNo: e.target.value })}
                                                placeholder="10-digit number"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="d-flex justify-content-end mt-3">
                                        <button
                                            type="button"
                                            className="btn btn-light me-2"
                                            onClick={handleModalCancel}
                                        >
                                            Cancel
                                        </button>
                                        <button type="submit" className="btn btn-primary">
                                            Add Labor
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>

                <DeleteModal Name="Delete Project Detail" />
            </div>
        </div>
    );
};

export default SiteProjectDetails;