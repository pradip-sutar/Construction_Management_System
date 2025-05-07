import { useState } from 'react';
import {
    FaBars,
    FaBell,
    FaSync,
    FaSearch,
    FaPlus,
    FaCheck,
    FaExclamationTriangle,
    FaCamera,
    FaDownload,
    FaTag,
    FaList,
    FaTasks,
    FaQrcode,
    FaMicrophone,
    FaQuestionCircle
} from 'react-icons/fa';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const SiteInchargeDashboard = () => {
    // State for interactivity
    const [searchTerm, setSearchTerm] = useState('');
    const [photoFilter, setPhotoFilter] = useState('All');
    const [issueFilter, setIssueFilter] = useState('Open');
    const [inventoryFilter, setInventoryFilter] = useState('All');
    const [laborForm, setLaborForm] = useState([
        { name: 'John Doe', id: 'L001', category: 'Skilled', inTime: '', outTime: '' },
        { name: 'Jane Smith', id: 'L002', category: 'Unskilled', inTime: '', outTime: '' },
      ]);
      
    const [dailyUpdate, setDailyUpdate] = useState({
        date: new Date().toISOString().split('T')[0],
        workSummary: '',
        manpower: [{ role: '', count: '' }],
        materials: [{ item: '', qty: '' }],
        photos: [],
        remarks: ''
    });
    const [selectedReport, setSelectedReport] = useState(null);
    const [selectedJobOrder, setSelectedJobOrder] = useState(null);
    const [showAddIssue, setShowAddIssue] = useState(false);
    const [newIssue, setNewIssue] = useState({ type: 'Material', description: '', photo: null });
    const [notifications, setNotifications] = useState([
        { id: 1, type: 'Job Order', message: 'New Job Order JO001 assigned', time: '2 hours ago', read: false },
        { id: 2, type: 'Material Receipt', message: 'Cement delivery GRN00123 received', time: '5 hours ago', read: false },
        { id: 3, type: 'System Alert', message: 'Low stock alert for Steel Bars', time: '1 day ago', read: false }
    ]);
    const [lastSynced, setLastSynced] = useState(new Date().toLocaleString());


    

    // Mock labor data for work summary
    const laborData = [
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
        {
            id: 'L003',
            name: 'Bob Johnson',
            category: 'Skilled',
            aadhar: '4567-8901-2345',
            phoneNo: '7654321098',
            inTime: new Date('2025-05-06T08:45:00'),
            outTime: new Date('2025-05-06T16:45:00'),
        },
    ];

    // Compute work summary from labor data
    const workSummary = {
        manpower: [
            {
                role: 'Skilled',
                count: laborData.filter((worker) => worker.category === 'Skilled').length,
                inTime: laborData
                    .filter((worker) => worker.category === 'Skilled')
                    .map((worker) => worker.inTime.toLocaleTimeString())
                    .join(', '),
                outTime: laborData
                    .filter((worker) => worker.category === 'Skilled')
                    .map((worker) => worker.outTime.toLocaleTimeString())
                    .join(', '),
            },
            {
                role: 'Unskilled',
                count: laborData.filter((worker) => worker.category === 'Unskilled').length,
                inTime: laborData
                    .filter((worker) => worker.category === 'Unskilled')
                    .map((worker) => worker.inTime.toLocaleTimeString())
                    .join(', '),
                outTime: laborData
                    .filter((worker) => worker.category === 'Unskilled')
                    .map((worker) => worker.outTime.toLocaleTimeString())
                    .join(', '),
            },
        ],
        materials: [
            { item: 'Cement', qty: 50, unit: 'Bags' },
            { item: 'Steel Bars', qty: 2, unit: 'Tons' },
            { item: 'Bricks', qty: 1000, unit: 'Nos' }
        ]
    };

    const photos = [
        { id: 1, url: 'https://via.placeholder.com/150', date: '2025-05-05', caption: 'Foundation work', milestone: 'Phase 1' },
        { id: 2, url: 'https://via.placeholder.com/150', date: '2025-05-04', caption: 'Steel reinforcement', milestone: 'Phase 1' },
        { id: 3, url: 'https://via.placeholder.com/150', date: '2025-05-03', caption: 'Site cleanup', milestone: 'Phase 2' }
    ];

    const jobOrders = [
        { id: 'JO001', task: 'Foundation Pouring', deadline: '2025-05-07', priority: 'High', status: 'Pending' },
        { id: 'JO002', task: 'Wall Framing', deadline: '2025-05-09', priority: 'Medium', status: 'In Progress' },
        { id: 'JO003', task: 'Roofing', deadline: '2025-05-05', priority: 'High', status: 'Pending' }
    ];

    const issues = [
        { id: 1, type: 'Material', description: 'Shortage of cement bags', date: '2025-05-03', status: 'Pending' },
        { id: 2, type: 'Manpower', description: 'Insufficient carpenters', date: '2025-05-02', status: 'Resolved' },
        { id: 3, type: 'Material', description: 'Damaged steel bars', date: '2025-05-01', status: 'Pending' }
    ];

    const inventory = [
        { name: 'Cement', uom: 'Bags', stock: 50, reorder: 100, category: 'Materials' },
        { name: 'Steel Bars', uom: 'Tons', stock: 2, reorder: 5, category: 'Materials' },
        { name: 'Bricks', uom: 'Nos', stock: 1000, reorder: 2000, category: 'Materials' }
    ];

    const upcomingTasks = [
        { date: '2025-05-06', task: 'Concrete Mixing', priority: 'High', contractor: 'ABC Builders' },
        { date: '2025-05-07', task: 'Wall Framing', priority: 'Medium', contractor: 'XYZ Contractors' },
        { date: '2025-05-08', task: 'Electrical Setup', priority: 'Low', contractor: 'Safety Plus' }
    ];

    // Interactivity functions
    const filteredPhotos = photos.filter(p => photoFilter === 'All' || p.milestone === photoFilter);
    const filteredIssues = issues.filter(i => issueFilter === 'All' || i.status === issueFilter);
    const filteredInventory = inventory.filter(i => inventoryFilter === 'All' || i.category === inventoryFilter);

    const handleAddManpower = () => {
        setDailyUpdate({
            ...dailyUpdate,
            manpower: [...dailyUpdate.manpower, { role: '', count: '' }]
        });
    };

    const handleAddMaterial = () => {
        setDailyUpdate({
            ...dailyUpdate,
            materials: [...dailyUpdate.materials, { item: '', qty: '' }]
        });
    };

    const handleManpowerChange = (index, field, value) => {
        const updatedManpower = [...dailyUpdate.manpower];
        updatedManpower[index][field] = value;
        setDailyUpdate({ ...dailyUpdate, manpower: updatedManpower });
    };

    const handleMaterialChange = (index, field, value) => {
        const updatedMaterials = [...dailyUpdate.materials];
        updatedMaterials[index][field] = value;
        setDailyUpdate({ ...dailyUpdate, materials: updatedMaterials });
    };

    const handleSubmitUpdate = (isDraft) => {
        if (!dailyUpdate.workSummary || dailyUpdate.manpower.some(m => !m.role || !m.count) || dailyUpdate.materials.some(m => !m.item || !m.qty)) {
            alert('Please fill all mandatory fields');
            return;
        }
        alert(isDraft ? 'Saved as draft' : 'Update submitted successfully');
    };

    const markNotificationRead = (id) => {
        setNotifications(notifications.map(notif => notif.id === id ? { ...notif, read: true } : notif));
    };

    const handleAddIssue = () => {
        if (!newIssue.description) {
            alert('Please provide issue description');
            return;
        }
        alert(`Issue added: ${newIssue.type} - ${newIssue.description}`);
        setNewIssue({ type: 'Material', description: '', photo: null });
        setShowAddIssue(false);
    };

    const handleAddLaborRow = () => {
        setLaborForm([...laborForm, { name: '', id: '', category: 'Skilled', inTime: '', outTime: '' }]);
    };

    const handleLaborChange = (index, field, value) => {
        const updatedLabor = [...laborForm];
        updatedLabor[index][field] = value;
        setLaborForm(updatedLabor);
    };

    const handleSubmitLabor = () => {
        if (laborForm.some(labor => !labor.name || !labor.id || !labor.inTime || !labor.outTime)) {
            alert('Please fill all mandatory fields');
            return;
        }
        alert('Labor data submitted successfully');
        setLaborForm([{ name: '', id: '', category: 'Skilled', inTime: '', outTime: '' }]);
    };

    // Chart data
    const inventoryChartData = {
        labels: filteredInventory.map(i => i.name),
        datasets: [{
            label: 'Stock Level',
            data: filteredInventory.map(i => i.stock),
            backgroundColor: filteredInventory.map(i => i.stock < i.reorder ? '#dc3545' : '#28a745')
        }]
    };

    // Modals
    const ReportModal = ({ report, onClose }) => {
        if (!report) return null;
        return (
            <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                <div className="modal-dialog modal-lg">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">Daily Report</h5>
                            <button type="button" className="btn-close" onClick={onClose} aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            <h6>Manpower</h6>
                            <ul>
                                {report.manpower.map((m, idx) => (
                                    <li key={idx}>
                                        {m.role}: {m.count} (In: {m.inTime || 'N/A'}, Out: {m.outTime || 'N/A'})
                                    </li>
                                ))}
                            </ul>
                            <h6>Materials Consumed</h6>
                            <ul>
                                {report.materials.map((m, idx) => (
                                    <li key={idx}>{m.item}: {m.qty} {m.unit}</li>
                                ))}
                            </ul>
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" onClick={onClose}>Close</button>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    const JobOrderModal = ({ jobOrder, onClose }) => {
        if (!jobOrder) return null;
        return (
            <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">Job Order Details</h5>
                            <button type="button" className="btn-close" onClick={onClose} aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            <p><strong>ID:</strong> {jobOrder.id}</p>
                            <p><strong>Task:</strong> {jobOrder.task}</p>
                            <p><strong>Deadline:</strong> {jobOrder.deadline}</p>
                            <p><strong>Priority:</strong> {jobOrder.priority}</p>
                            <p><strong>Status:</strong> {jobOrder.status}</p>
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" onClick={onClose}>Close</button>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className='page-wrapper'>
            <div className='container-fluid'>
                <div className="d-flex min-vh-100" style={{ backgroundColor: '#F5F5F5' }}>
                    {/* Main Content */}
                    <div className="flex-grow-1">
                        {/* Main Grid */}
                        <div className="container-fluid p-4">
                            {/* Top Row */}
                            <div className="row g-4 mb-4">
                                {/* Today's Work Summary */}
                                <div className="col-lg-4 col-md-6">
                                    <div className="card shadow-sm" style={{ borderRadius: '0.5rem', borderColor: '#8B4513' }}>
                                        <div className="card-header d-flex justify-content-between align-items-center" style={{ backgroundColor: '#8B4513', color: '#FFFFFF' }}>
                                            <h5 className="card-title mb-0">Today's Work Summary</h5>
                                            <button className="btn btn-light btn-sm" onClick={() => setLastSynced(new Date().toLocaleString())}>
                                                <FaSync />
                                            </button>
                                        </div>
                                        <div className="card-body">
                                            <div>
                                                <h6>Materials Consumed</h6>
                                                <ul>
                                                    {workSummary.materials.map((m, idx) => (
                                                        <li key={idx}>{m.item}: {m.qty} {m.unit}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                            <button
                                                className="btn btn-primary w-100"
                                                style={{ backgroundColor: '#8B4513', borderColor: '#8B4513' }}
                                                onClick={() => setSelectedReport(workSummary)}
                                            >
                                                View Detailed Report
                                            </button>
                                        </div>
                                    </div>

                                    <div className="card shadow-sm mt-4" style={{ borderRadius: '0.5rem', borderColor: '#8B4513' }}>
                                        <div className="card-header d-flex justify-content-between align-items-center" style={{ backgroundColor: '#8B4513', color: '#FFFFFF' }}>
                                            <h5 className="card-title mb-0">Today's Labor Summary</h5>
                                            <button className="btn btn-light btn-sm" onClick={() => setLastSynced(new Date().toLocaleString())}>
                                                <FaSync />
                                            </button>
                                        </div>
                                        <div className="card-body">
                                            <div>
                                                <div className="mb-3">
                                                    <h6>Manpower on Site: {workSummary.manpower.reduce((sum, m) => sum + m.count, 0)}</h6>
                                                    <ul>
                                                        {workSummary.manpower.map((m, idx) => (
                                                            <li key={idx}>
                                                                {m.role}: {m.count} (In: {m.inTime || 'N/A'}, Out: {m.outTime || 'N/A'})
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="card shadow-sm mt-4" style={{ borderRadius: '0.5rem', borderColor: '#8B4513' }}>
                                        <div className="card-header d-flex justify-content-between align-items-center" style={{ backgroundColor: '#8B4513', color: '#FFFFFF' }}>
                                            <h5 className="card-title mb-0">Labor Attendance Form</h5>
                                        </div>
                                        <div className="card-body">
                                            {laborForm.map((labor, idx) => (
                                                <div key={idx} className="mb-3">
                                                    <div className="row g-2">
                                                        <div className="col-md-4">
                                                            <input
                                                                type="text"
                                                                className="form-control"
                                                                placeholder="Labor Name"
                                                                value={labor.name}
                                                                readOnly // 👈 static
                                                            />
                                                        </div>
                                                        <div className="col-md-3">
                                                            <input
                                                                type="text"
                                                                className="form-control"
                                                                placeholder="Labor ID"
                                                                value={labor.id}
                                                                readOnly // 👈 static
                                                            />
                                                        </div>
                                                        <div className="col-md-3">
                                                            <select
                                                                className="form-select"
                                                                value={labor.category}
                                                                disabled // 👈 static
                                                            >
                                                                <option value="Skilled">Skilled</option>
                                                                <option value="Unskilled">Unskilled</option>
                                                            </select>
                                                        </div>
                                                    </div>
                                                    <div className="row g-2 mt-2">
                                                        <div className="col-md-6">
                                                            <input
                                                                type="time"
                                                                className="form-control"
                                                                placeholder="In Time"
                                                                value={labor.inTime}
                                                                onChange={(e) => handleLaborChange(idx, 'inTime', e.target.value)}
                                                            />
                                                        </div>
                                                        <div className="col-md-6">
                                                            <input
                                                                type="time"
                                                                className="form-control"
                                                                placeholder="Out Time"
                                                                value={labor.outTime}
                                                                onChange={(e) => handleLaborChange(idx, 'outTime', e.target.value)}
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                            <div className="d-flex gap-2">
                                                <button
                                                    className="btn btn-primary w-100"
                                                    style={{ backgroundColor: '#8B4513', borderColor: '#8B4513' }}
                                                    onClick={handleSubmitLabor}
                                                >
                                                    Submit Labor Data
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                </div>

                                {/* Daily Update Upload */}
                                <div className="col-lg-8 col-md-6">
                                    <div className="card shadow-sm" style={{ borderRadius: '0.5rem', borderColor: '#8B4513' }}>
                                        <div className="card-header" style={{ backgroundColor: '#8B4513', color: '#FFFFFF' }}>
                                            <h5 className="card-title mb-0">Daily Update Upload</h5>
                                        </div>
                                        <div className="card-body">
                                            <div className="mb-3">
                                                <label className="form-label">Date</label>
                                                <input type="date" className="form-control" value={dailyUpdate.date} disabled />
                                            </div>
                                            <div className="mb-3">
                                                <label className="form-label">Work Summary</label>
                                                <textarea
                                                    className="form-control"
                                                    value={dailyUpdate.workSummary}
                                                    onChange={(e) => setDailyUpdate({ ...dailyUpdate, workSummary: e.target.value })}
                                                    rows="3"
                                                ></textarea>
                                            </div>
                                            <div className="mb-3">
                                                <label className="form-label">Manpower Details</label>
                                                {dailyUpdate.manpower.map((m, idx) => (
                                                    <div key={idx} className="d-flex gap-2 mb-2">
                                                        <input
                                                            type="text"
                                                            className="form-control"
                                                            placeholder="Role"
                                                            value={m.role}
                                                            onChange={(e) => handleManpowerChange(idx, 'role', e.target.value)}
                                                        />
                                                        <input
                                                            type="number"
                                                            className="form-control"
                                                            placeholder="Count"
                                                            value={m.count}
                                                            onChange={(e) => handleManpowerChange(idx, 'count', e.target.value)}
                                                        />
                                                    </div>
                                                ))}
                                                <button className="btn btn-outline-secondary btn-sm" onClick={handleAddManpower}>
                                                    <FaPlus /> Add Role
                                                </button>
                                            </div>
                                            <div className="mb-3">
                                                <label className="form-label">Materials Used</label>
                                                {dailyUpdate.materials.map((m, idx) => (
                                                    <div key={idx} className="d-flex gap-2 mb-2">
                                                        <input
                                                            type="text"
                                                            className="form-control"
                                                            placeholder="Item"
                                                            value={m.item}
                                                            onChange={(e) => handleMaterialChange(idx, 'item', e.target.value)}
                                                        />
                                                        <input
                                                            type="number"
                                                            className="form-control"
                                                            placeholder="Qty"
                                                            value={m.qty}
                                                            onChange={(e) => handleMaterialChange(idx, 'qty', e.target.value)}
                                                        />
                                                    </div>
                                                ))}
                                                <button className="btn btn-outline-secondary btn-sm" onClick={handleAddMaterial}>
                                                    <FaPlus /> Add Material
                                                </button>
                                            </div>
                                            <div className="mb-3">
                                                <label className="form-label">Photos</label>
                                                <div className="border p-3 text-center" style={{ backgroundColor: '#E5E7EB' }}>
                                                    <p>Drag & drop photos here or click to upload</p>
                                                    <button
                                                        className="btn btn-outline-primary"
                                                        onClick={() => alert('Simulate photo upload')}
                                                    >
                                                        Upload Photos
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="mb-3">
                                                <label className="form-label">Remarks</label>
                                                <textarea
                                                    className="form-control"
                                                    value={dailyUpdate.remarks}
                                                    onChange={(e) => setDailyUpdate({ ...dailyUpdate, remarks: e.target.value })}
                                                    rows="2"
                                                ></textarea>
                                            </div>
                                            <div className="mb-3">
                                                <button
                                                    className="btn btn-outline-secondary btn-sm me-2"
                                                    onClick={() => alert('Simulate voice note recording')}
                                                >
                                                    <FaMicrophone /> Add Voice Note
                                                </button>
                                            </div>
                                            <div className="d-flex gap-2">
                                                <button
                                                    className="btn btn-outline-secondary flex-grow-1"
                                                    onClick={() => handleSubmitUpdate(true)}
                                                >
                                                    Save Draft
                                                </button>
                                                <button
                                                    className="btn btn-primary flex-grow-1"
                                                    style={{ backgroundColor: '#8B4513', borderColor: '#8B4513' }}
                                                    onClick={() => handleSubmitUpdate(false)}
                                                >
                                                    Submit
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Middle Row */}
                            <div className="row g-4 mb-4">
                                {/* Site Photo Gallery */}
                                <div className="col-lg-4 col-md-6">
                                    <div className="card shadow-sm" style={{ borderRadius: '0.5rem', borderColor: '#8B4513' }}>
                                        <div className="card-header d-flex justify-content-between align-items-center" style={{ backgroundColor: '#8B4513', color: '#FFFFFF' }}>
                                            <h5 className="card-title mb-0">Site Photo Gallery</h5>
                                            <select
                                                className="form-select w-auto"
                                                value={photoFilter}
                                                onChange={(e) => setPhotoFilter(e.target.value)}
                                            >
                                                <option value="All">All</option>
                                                <option value="Phase 1">Phase 1</option>
                                                <option value="Phase 2">Phase 2</option>
                                            </select>
                                        </div>
                                        <div className="card-body">
                                            <div className="row g-2">
                                                {filteredPhotos.map((photo, idx) => (
                                                    <div key={idx} className="col-4">
                                                        <img
                                                            src={photo.url}
                                                            alt={photo.caption}
                                                            className="img-fluid rounded"
                                                            style={{ cursor: 'pointer' }}
                                                            onClick={() => alert(`Enlarge ${photo.caption}`)}
                                                        />
                                                        <div className="small text-muted mt-1">{photo.date}</div>
                                                        <div className="d-flex gap-1">
                                                            <button
                                                                className="btn btn-link p-0"
                                                                onClick={() => alert(`Download ${photo.caption}`)}
                                                            >
                                                                <FaDownload />
                                                            </button>
                                                            <button
                                                                className="btn btn-link p-0"
                                                                onClick={() => alert(`Tag ${photo.caption} to milestone`)}
                                                            >
                                                                <FaTag />
                                                            </button>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Pending Job Orders */}
                                <div className="col-lg-4 col-md-6">
                                    <div className="card shadow-sm" style={{ borderRadius: '0.5rem', borderColor: '#8B4513' }}>
                                        <div className="card-header" style={{ backgroundColor: '#8B4513', color: '#FFFFFF' }}>
                                            <h5 className="card-title mb-0">Pending Job Orders</h5>
                                        </div>
                                        <div className="card-body" style={{ maxHeight: '300px', overflowY: 'auto' }}>
                                            <div className="table-responsive">
                                                <table className="table table-hover">
                                                    <thead>
                                                        <tr>
                                                            <th>ID</th>
                                                            <th>Task</th>
                                                            <th>Deadline</th>
                                                            <th>Priority</th>
                                                            <th>Actions</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {jobOrders.map((job, idx) => (
                                                            <tr key={idx} className={new Date(job.deadline) < new Date() ? 'table-danger' : ''}>
                                                                <td>{job.id}</td>
                                                                <td>{job.task}</td>
                                                                <td>{job.deadline}</td>
                                                                <td>
                                                                    <span className={`badge ${job.priority === 'High' ? 'bg-danger' : job.priority === 'Medium' ? 'bg-warning' : 'bg-success'}`}>
                                                                        {job.priority}
                                                                    </span>
                                                                </td>
                                                                <td>
                                                                    <button
                                                                        className="btn btn-link text-primary p-0 me-2"
                                                                        onClick={() => setSelectedJobOrder(job)}
                                                                    >
                                                                        View
                                                                    </button>
                                                                    <button
                                                                        className="btn btn-success btn-sm"
                                                                        onClick={() => alert(`Update status for ${job.id}`)}
                                                                    >
                                                                        <FaCheck />
                                                                    </button>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Issues Log */}
                                <div className="col-lg-4 col-md-6">
                                    <div className="card shadow-sm" style={{ borderRadius: '0.5rem', borderColor: '#8B4513' }}>
                                        <div className="card-header d-flex justify-content-between align-items-center" style={{ backgroundColor: '#8B4513', color: '#FFFFFF' }}>
                                            <h5 className="card-title mb-0">Issues Log</h5>
                                            <select
                                                className="form-select w-auto"
                                                value={issueFilter}
                                                onChange={(e) => setIssueFilter(e.target.value)}
                                            >
                                                <option value="Open">Open</option>
                                                <option value="Resolved">Resolved</option>
                                                <option value="All">All</option>
                                            </select>
                                        </div>
                                        <div className="card-body" style={{ maxHeight: '300px', overflowY: 'auto' }}>
                                            {showAddIssue ? (
                                                <div className="mb-3">
                                                    <div className="mb-2">
                                                        <label className="form-label">Issue Type</label>
                                                        <select
                                                            className="form-select"
                                                            value={newIssue.type}
                                                            onChange={(e) => setNewIssue({ ...newIssue, type: e.target.value })}
                                                        >
                                                            <option value="Material">Material</option>
                                                            <option value="Manpower">Manpower</option>
                                                        </select>
                                                    </div>
                                                    <div className="mb-2">
                                                        <label className="form-label">Description</label>
                                                        <textarea
                                                            className="form-control"
                                                            value={newIssue.description}
                                                            onChange={(e) => setNewIssue({ ...newIssue, description: e.target.value })}
                                                            rows="3"
                                                        ></textarea>
                                                    </div>
                                                    <div className="mb-2">
                                                        <label className="form-label">Photo (Optional)</label>
                                                        <input
                                                            type="file"
                                                            className="form-control"
                                                            onChange={() => alert('Simulate photo upload')}
                                                        />
                                                    </div>
                                                    <div className="d-flex gap-2">
                                                        <button className="btn btn-secondary flex-grow-1" onClick={() => setShowAddIssue(false)}>
                                                            Cancel
                                                        </button>
                                                        <button
                                                            className="btn btn-primary flex-grow-1"
                                                            style={{ backgroundColor: '#8B4513', borderColor: '#8B4513' }}
                                                            onClick={handleAddIssue}
                                                        >
                                                            Add Issue
                                                        </button>
                                                    </div>
                                                </div>
                                            ) : (
                                                <>
                                                    <button
                                                        className="btn btn-primary w-100 mb-3"
                                                        style={{ backgroundColor: '#8B4513', borderColor: '#8B4513' }}
                                                        onClick={() => setShowAddIssue(true)}
                                                    >
                                                        <FaPlus /> Add New Issue
                                                    </button>
                                                    {filteredIssues.map((issue, idx) => (
                                                        <div key={idx} className="mb-3 p-3 bg-danger bg-opacity-10 rounded border-start border-4 border-danger">
                                                            <div className="d-flex justify-content-between">
                                                                <span className="fw-medium">{issue.type}</span>
                                                                <span className={`badge ${issue.status === 'Pending' ? 'bg-warning' : 'bg-success'}`}>
                                                                    {issue.status}
                                                                </span>
                                                            </div>
                                                            <div className="mt-1 small">
                                                                <p>{issue.description}</p>
                                                                <p>Date: {issue.date}</p>
                                                            </div>
                                                            <button
                                                                className="btn btn-link text-primary p-0"
                                                                onClick={() => alert(`View details for issue ${issue.id}`)}
                                                            >
                                                                View Status
                                                            </button>
                                                        </div>
                                                    ))}
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Bottom Row */}
                            <div className="row g-4">
                                {/* Inventory Available */}
                                <div className="col-lg-4 col-md-6">
                                    <div className="card shadow-sm" style={{ borderRadius: '0.5rem', borderColor: '#8B4513' }}>
                                        <div className="card-header d-flex justify-content-between align-items-center" style={{ backgroundColor: '#8B4513', color: '#FFFFFF' }}>
                                            <h5 className="card-title mb-0">Inventory Available</h5>
                                            <select
                                                className="form-select w-auto"
                                                value={inventoryFilter}
                                                onChange={(e) => setInventoryFilter(e.target.value)}
                                            >
                                                <option value="All">All</option>
                                                <option value="Materials">Materials</option>
                                            </select>
                                        </div>
                                        <div className="card-body">
                                            <div style={{ height: '200px' }} className="mb-3">
                                                <Bar data={inventoryChartData} />
                                            </div>
                                            <div className="table-responsive">
                                                <table className="table table-hover">
                                                    <thead>
                                                        <tr>
                                                            <th>Material</th>
                                                            <th>Stock</th>
                                                            <th>Reorder</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {filteredInventory.map((item, idx) => (
                                                            <tr key={idx} className={item.stock < item.reorder ? 'table-danger' : ''}>
                                                                <td>{item.name}</td>
                                                                <td>{item.stock} {item.uom}</td>
                                                                <td>{item.reorder} {item.uom}</td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                            <button
                                                className="btn btn-outline-secondary w-100"
                                                onClick={() => alert('Export inventory to CSV')}
                                            >
                                                <FaDownload /> Export CSV
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Upcoming Tasks */}
                                <div className="col-lg-4 col-md-6">
                                    <div className="card shadow-sm" style={{ borderRadius: '0.5rem', borderColor: '#8B4513' }}>
                                        <div className="card-header" style={{ backgroundColor: '#8B4513', color: '#FFFFFF' }}>
                                            <h5 className="card-title mb-0">Upcoming Tasks (Next 7 Days)</h5>
                                        </div>
                                        <div className="card-body" style={{ maxHeight: '300px', overflowY: 'auto' }}>
                                            {upcomingTasks.map((task, idx) => (
                                                <div key={idx} className="mb-3 p-3 bg-primary bg-opacity-10 rounded border-start border-4 border-primary" title={`Contractor: ${task.contractor}`}>
                                                    <div className="d-flex justify-content-between">
                                                        <span className="fw-medium">{task.task}</span>
                                                        <span className={`badge ${task.priority === 'High' ? 'bg-danger' : task.priority === 'Medium' ? 'bg-warning' : 'bg-success'}`}>
                                                            {task.priority}
                                                        </span>
                                                    </div>
                                                    <div className="mt-1 small">
                                                        <p>Date: {task.date}</p>
                                                    </div>
                                                    <button
                                                        className="btn btn-success btn-sm w-100"
                                                        onClick={() => alert(`Mark ${task.task} as started/completed`)}
                                                    >
                                                        <FaCheck /> Update Status
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Notifications */}
                                <div className="col-lg-4 col-md-6">
                                    <div className="card shadow-sm" style={{ borderRadius: '0.5rem', borderColor: '#8B4513' }}>
                                        <div className="card-header" style={{ backgroundColor: '#8B4513', color: '#FFFFFF' }}>
                                            <h5 className="card-title mb-0">Notifications</h5>
                                        </div>
                                        <div className="card-body" style={{ maxHeight: '300px', overflowY: 'auto' }}>
                                            {notifications.map((notif, idx) => (
                                                <div
                                                    key={notif.id}
                                                    onClick={() => markNotificationRead(notif.id)}
                                                    className={`mb-2 p-3 rounded border-start border-4 cursor-pointer ${notif.read
                                                        ? 'bg-light border-secondary'
                                                        : {
                                                            'Job Order': 'bg-primary bg-opacity-10 border-primary',
                                                            'Material Receipt': 'bg-success bg-opacity-10 border-success',
                                                            'System Alert': 'bg-danger bg-opacity-10 border-danger'
                                                        }[notif.type]
                                                        }`}
                                                >
                                                    <div className="d-flex">
                                                        {notif.type === 'Job Order' && <FaTasks className="me-2 text-primary" />}
                                                        {notif.type === 'Material Receipt' && <FaCheck className="me-2 text-success" />}
                                                        {notif.type === 'System Alert' && <FaExclamationTriangle className="me-2 text-danger" />}
                                                        <div>
                                                            <p className="fw-medium mb-1">{notif.type}</p>
                                                            <p className="small text-muted mb-1">{notif.message}</p>
                                                            <p className="text-muted" style={{ fontSize: '0.75rem' }}>{notif.time}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Modals */}
                    <ReportModal report={selectedReport} onClose={() => setSelectedReport(null)} />
                    <JobOrderModal jobOrder={selectedJobOrder} onClose={() => setSelectedJobOrder(null)} />
                </div>
            </div>
        </div>
    );
};

export default SiteInchargeDashboard;