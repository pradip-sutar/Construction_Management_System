import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import Breadcrumbs from '../../../../components/Breadcrumbs';
import SearchBox from '../../../../components/SearchBox';
import 'bootstrap/dist/css/bootstrap.min.css';

const LaborMasterList = () => {
    const navigate = useNavigate();
    const [data, setData] = useState([
        {
            id: 'L001',
            name: 'John Doe',
            category: 'Skilled',
            aadhar: '1234-5678-9012',
            phoneNo: '9876543210',
            inTime: new Date('2025-05-06T09:00:00'),
            outTime: new Date('2025-05-06T17:00:00'),
        },
        {
            id: 'L002',
            name: 'Jane Smith',
            category: 'Unskilled',
            aadhar: '9876-5432-1098',
            phoneNo: '8765432109',
            inTime: new Date('2025-05-06T08:30:00'),
            outTime: new Date('2025-05-06T16:30:00'),
        },
    ]);
    const [filteredData, setFilteredData] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [sortConfig, setSortConfig] = useState({ key: null, direction: null });
    const [newLabor, setNewLabor] = useState({
        id: '',
        name: '',
        category: '',
        aadhar: '',
        phoneNo: '',
        inTime: null,
        outTime: null,
    });

    // Reference for Bootstrap modal
    const addModalRef = useRef(null);

    // Initialize Bootstrap modal
    useEffect(() => {
        let mounted = true;

        import('bootstrap/dist/js/bootstrap.bundle.min.js')
            .then((bootstrap) => {
                if (mounted) {
                    const addModalElement = document.getElementById('addLaborModal');
                    if (addModalElement && !addModalRef.current) {
                        addModalRef.current = new bootstrap.Modal(addModalElement, {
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
            if (addModalRef.current) {
                addModalRef.current.dispose();
                addModalRef.current = null;
            }
        };
    }, []);

    // Control modal visibility
    useEffect(() => {
        if (addModalRef.current) {
            if (modalOpen) {
                addModalRef.current.show();
            } else {
                addModalRef.current.hide();
            }
        } else {
            console.warn('addModalRef is not initialized');
        }
    }, [modalOpen]);

    const openAddModal = () => {
        setModalOpen(true);
        setNewLabor({
            id: `L${(data.length + 1).toString().padStart(3, '0')}`,
            name: '',
            category: '',
            aadhar: '',
            phoneNo: '',
            inTime: null,
            outTime: null,
        });
    };

    const handleModalOk = (e) => {
        e.preventDefault();
        const { id, name, category, aadhar, phoneNo, inTime, outTime } = e.target.elements;

        if (!id.value || !name.value || !category.value || !aadhar.value || !phoneNo.value || !inTime.value || !outTime.value) {
            alert('Please fill all fields.');
            return;
        }

        const newRecord = {
            id: id.value,
            name: name.value,
            category: category.value,
            aadhar: aadhar.value,
            phoneNo: phoneNo.value,
            inTime: new Date(inTime.value),
            outTime: new Date(outTime.value),
        };

        setData([...data, newRecord]);
        setModalOpen(false);
        setNewLabor({
            id: '',
            name: '',
            category: '',
            aadhar: '',
            phoneNo: '',
            inTime: null,
            outTime: null,
        });
    };

    const handleModalCancel = () => {
        setModalOpen(false);
        setNewLabor({
            id: '',
            name: '',
            category: '',
            aadhar: '',
            phoneNo: '',
            inTime: null,
            outTime: null,
        });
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
            if (aValue instanceof Date) {
                return sortConfig.direction === 'asc' ? aValue - bValue : bValue - aValue;
            }
            return sortConfig.direction === 'asc' ? aValue - bValue : bValue - aValue;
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
                <div className='col-md-12 d-flex justify-content-between align-items-center'>
                    <Breadcrumbs
                        maintitle="Labor Master List"
                        title="Dashboard"
                        subtitle="Labor Master"
                    />
                </div>

                <div className="row mb-3">
                    <div className="col-md-12 d-flex justify-content-between align-items-center">
                        <SearchBox />
                        <button className="filter-btn" onClick={openAddModal}>
                            <i className="fa fa-plus mr-1" /> Add Labor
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
                                                <th onClick={() => requestSort('id')}>ID</th>
                                                <th onClick={() => requestSort('name')}>Name</th>
                                                <th onClick={() => requestSort('category')}>Category</th>
                                                <th onClick={() => requestSort('aadhar')}>Aadhar</th>
                                                <th onClick={() => requestSort('phoneNo')}>Phone No</th>
                                                <th onClick={() => requestSort('inTime')}>In Time</th>
                                                <th onClick={() => requestSort('outTime')}>Out Time</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {sortedData().map((record, index) => (
                                                <tr key={record.id}>
                                                    <td>{index + 1}</td>
                                                    <td>{record.id}</td>
                                                    <td>{record.name}</td>
                                                    <td>{record.category}</td>
                                                    <td>{record.aadhar}</td>
                                                    <td>{record.phoneNo}</td>
                                                    <td>{record.inTime.toLocaleString()}</td>
                                                    <td>{record.outTime.toLocaleString()}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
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
                                <form onSubmit={handleModalOk}>
                                    {/* Name - Full Width */}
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

                                    {/* Category & Department */}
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

                                    {/* Aadhar & Phone */}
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

                                    {/* In Time & Out Time */}
                                    <div className="row">
                                        <div className="col-md-6 form-group mb-3">
                                            <label className="form-label">In Time <span className="text-danger">*</span></label>
                                            <DatePicker
                                                selected={newLabor.inTime}
                                                onChange={(date) => setNewLabor({ ...newLabor, inTime: date })}
                                                showTimeSelect
                                                showTimeSelectOnly
                                                timeIntervals={15}
                                                timeCaption="Time"
                                                dateFormat="HH:mm"
                                                className="form-control"
                                                name="inTime"
                                                required
                                            />
                                        </div>
                                        <div className="col-md-6 form-group mb-3">
                                            <label className="form-label">Out Time <span className="text-danger">*</span></label>
                                            <DatePicker
                                                selected={newLabor.outTime}
                                                onChange={(date) => setNewLabor({ ...newLabor, outTime: date })}
                                                showTimeSelect
                                                showTimeSelectOnly
                                                timeIntervals={15}
                                                timeCaption="Time"
                                                dateFormat="HH:mm"
                                                className="form-control"
                                                name="outTime"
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


            </div>
        </div>
    );
};

export default LaborMasterList;