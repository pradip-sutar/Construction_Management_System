import { useState } from 'react';
import {
    FaBars,
    FaBell,
    FaExclamationTriangle,
    FaTruck,
    FaCheck,
    FaPlusCircle,
    FaFileExport,
    FaFilter,
    FaSort,
    FaPaperclip,
    FaEnvelope,
    FaCalendarAlt,
    FaChartPie,
    FaChartBar,
    FaSearch
} from 'react-icons/fa';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Pie, Bar } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const PurchaseDashboard = () => {
    // State for interactivity
    const [activeTab, setActiveTab] = useState('Pending');
    const [searchTerm, setSearchTerm] = useState('');
    const [poFilter, setPoFilter] = useState('All');
    const [supplierSort, setSupplierSort] = useState('orders');
    const [selectedPO, setSelectedPO] = useState(null);
    const [selectedSupplier, setSelectedSupplier] = useState(null);
    const [notifications, setNotifications] = useState([
        { id: 1, type: 'Supplier Delay', message: 'ABC Materials delayed PO78954', time: '1 hour ago', read: false },
        { id: 2, type: 'Quality Complaint', message: 'Issue with Steel Bars from XYZ Traders', time: '5 hours ago', read: false },
        { id: 3, type: 'PO Pending', message: 'PO79001 awaits approval', time: '1 day ago', read: false }
    ]);

    // Mock data
    const purchaseRequests = [
        { id: 'PR001', date: '2025-05-01', requestedBy: 'John Doe', status: 'Pending', department: 'Construction', priority: 'High' },
        { id: 'PR002', date: '2025-05-02', requestedBy: 'Sarah Kim', status: 'Approved', department: 'Electrical', priority: 'Medium' },
        { id: 'PR003', date: '2025-05-03', requestedBy: 'Michael Chen', status: 'Pending', department: 'Safety', priority: 'Low' }
    ];

    const poSummary = {
        total: 45,
        new: 10,
        inProgress: 20,
        completed: 15,
        list: [
            { id: 'PO78954', status: 'New', project: 'Alpha', supplier: 'ABC Materials' },
            { id: 'PO78965', status: 'In Progress', project: 'Beta', supplier: 'XYZ Traders' },
            { id: 'PO79001', status: 'Completed', project: 'Gamma', supplier: 'Safety Plus' }
        ]
    };

    const suppliers = [
        { name: 'ABC Materials', orders: 25, value: 150000 },
        { name: 'XYZ Traders', orders: 15, value: 95000 },
        { name: 'Safety Plus', orders: 10, value: 60000 }
    ];

    const grns = [
        { id: 'GRN00123', po: 'PO78954', date: '2025-05-07', status: 'Pending' },
        { id: 'GRN00124', po: 'PO78965', date: '2025-05-08', status: 'Pending' },
        { id: 'GRN00125', po: 'PO79001', date: '2025-05-10', status: 'Verified' }
    ];

    const pendingDeliveries = [
        { supplier: 'ABC Materials', po: 'PO78954', expected: '2025-05-07', delayed: true },
        { supplier: 'XYZ Traders', po: 'PO78965', expected: '2025-05-08', delayed: false },
        { supplier: 'Safety Plus', po: 'PO79001', expected: '2025-05-10', delayed: false }
    ];

    const lowStockItems = [
        { name: 'Cement (OPC)', current: 15, reorder: 50 },
        { name: 'Safety Gloves', current: 8, reorder: 20 },
        { name: 'Plywood Sheets', current: 5, reorder: 25 }
    ];

    const timelineData = [
        { stage: 'Request Raised', date: '2025-05-01', status: 'Completed' },
        { stage: 'PO Generated', date: '2025-05-02', status: 'Completed' },
        { stage: 'Supplier Confirmed', date: '2025-05-03', status: 'In Progress' },
        { stage: 'Goods Dispatched', date: '', status: 'Pending' },
        { stage: 'GRN Completed', date: '', status: 'Pending' }
    ];

    // Interactivity functions
    const filteredRequests = purchaseRequests.filter(req =>
        req.status.includes(activeTab) &&
        (req.requestedBy.toLowerCase().includes(searchTerm.toLowerCase()) || req.id.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    const filteredPOs = poSummary.list.filter(po => poFilter === 'All' || po.project === poFilter);

    const sortedSuppliers = [...suppliers].sort((a, b) => supplierSort === 'orders' ? b.orders - a.orders : b.value - a.value);

    const markNotificationRead = (id) => {
        setNotifications(notifications.map(notif => notif.id === id ? { ...notif, read: true } : notif));
    };

    // Chart data
    const poPieData = {
        labels: ['New', 'In Progress', 'Completed'],
        datasets: [{
            data: [poSummary.new, poSummary.inProgress, poSummary.completed],
            backgroundColor: ['#007bff', '#ffc107', '#28a745']
        }]
    };

    const supplierBarData = {
        labels: sortedSuppliers.map(s => s.name),
        datasets: [{
            label: supplierSort === 'orders' ? 'No. of Orders' : 'Order Value ($)',
            data: sortedSuppliers.map(s => supplierSort === 'orders' ? s.orders : s.value),
            backgroundColor: '#007bff'
        }]
    };

    // Modals
    const POModal = ({ poList, onClose }) => {
        if (!poList) return null;
        return (
            <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                <div className="modal-dialog modal-lg">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">Purchase Orders</h5>
                            <button type="button" className="btn-close" onClick={onClose} aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            <div className="table-responsive">
                                <table className="table table-hover">
                                    <thead>
                                        <tr>
                                            <th>PO ID</th>
                                            <th>Status</th>
                                            <th>Project</th>
                                            <th>Supplier</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {poList.map((po, idx) => (
                                            <tr key={idx}>
                                                <td>{po.id}</td>
                                                <td>{po.status}</td>
                                                <td>{po.project}</td>
                                                <td>{po.supplier}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" onClick={onClose}>Close</button>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    const SupplierModal = ({ supplier, onClose }) => {
        if (!supplier) return null;
        return (
            <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">{supplier.name} Performance</h5>
                            <button type="button" className="btn-close" onClick={onClose} aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            <p><strong>Orders:</strong> {supplier.orders}</p>
                            <p><strong>Total Value:</strong> ${supplier.value.toLocaleString()}</p>
                            <p><strong>Rating:</strong> 4.5/5 (Simulated)</p>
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
                <div className="d-flex min-vh-100 bg-light">

                    {/* Main Content */}
                    <div className="flex-grow-1">
                        {/* Top Bar */}
                        <div className="bg-white border-bottom shadow-sm p-3 d-flex justify-content-between align-items-center">
                            <div className="d-flex align-items-center">
                                <FaBars className="me-3 d-lg-none" style={{ cursor: 'pointer' }} />
                                <h4 className="mb-0">Purchase Dashboard</h4>
                            </div>
                            <div className="d-flex align-items-center">
                                <button className="btn btn-primary me-2">
                                    <FaPlusCircle className="me-1" /> New Request
                                </button>
                                <button className="btn btn-outline-secondary me-2">
                                    <FaFileExport className="me-1" /> Export
                                </button>
                                <div className="position-relative">
                                    <FaBell className="text-primary" style={{ cursor: 'pointer' }} />
                                    <span className="badge bg-danger position-absolute top-0 start-100 translate-middle">
                                        {notifications.filter(n => !n.read).length}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Main Grid */}
                        <div className="container-fluid p-4">
                            {/* Top Row */}
                            <div className="row g-4 mb-4">
                                {/* Purchase Requests */}
                                <div className="col-lg-8">
                                    <div className="card shadow-sm">
                                        <div className="card-header d-flex justify-content-between align-items-center">
                                            <h5 className="card-title mb-0">Purchase Requests</h5>
                                            <div className="input-group w-auto">
                                                <span className="input-group-text"><FaSearch /></span>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    placeholder="Search requests..."
                                                    value={searchTerm}
                                                    onChange={(e) => setSearchTerm(e.target.value)}
                                                    aria-label="Search requests"
                                                />
                                            </div>
                                        </div>
                                        <div className="card-body">
                                            <ul className="nav nav-tabs mb-3">
                                                <li className="nav-item">
                                                    <button
                                                        className={`nav-link ${activeTab === 'Pending' ? 'active' : ''}`}
                                                        onClick={() => setActiveTab('Pending')}
                                                    >
                                                        Pending
                                                    </button>
                                                </li>
                                                <li className="nav-item">
                                                    <button
                                                        className={`nav-link ${activeTab === 'Approved' ? 'active' : ''}`}
                                                        onClick={() => setActiveTab('Approved')}
                                                    >
                                                        Approved
                                                    </button>
                                                </li>
                                            </ul>
                                            <div className="table-responsive">
                                                <table className="table table-hover">
                                                    <thead>
                                                        <tr>
                                                            <th>Request ID</th>
                                                            <th>Date Raised</th>
                                                            <th>Requested By</th>
                                                            <th>Status</th>
                                                            <th>Actions</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {filteredRequests.map((req, idx) => (
                                                            <tr key={idx}>
                                                                <td>{req.id}</td>
                                                                <td>{req.date}</td>
                                                                <td>{req.requestedBy}</td>
                                                                <td>
                                                                    <span className={`badge ${req.status === 'Pending' ? 'bg-warning' : 'bg-success'}`}>
                                                                        {req.status}
                                                                    </span>
                                                                </td>
                                                                <td>
                                                                    {req.status === 'Pending' && (
                                                                        <>
                                                                            <button
                                                                                className="btn btn-success btn-sm me-1"
                                                                                onClick={() => alert(`Approved ${req.id}`)}
                                                                            >
                                                                                Approve
                                                                            </button>
                                                                            <button
                                                                                className="btn btn-danger btn-sm"
                                                                                onClick={() => alert(`Rejected ${req.id}`)}
                                                                            >
                                                                                Reject
                                                                            </button>
                                                                        </>
                                                                    )}
                                                                    <button
                                                                        className="btn btn-link text-primary p-0 ms-2"
                                                                        onClick={() => alert(`View details for ${req.id}`)}
                                                                    >
                                                                        <FaPaperclip />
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

                                {/* PO Summary */}
                                <div className="col-lg-4">
                                    <div className="card shadow-sm">
                                        <div className="card-header">
                                            <h5 className="card-title mb-0">PO Summary</h5>
                                        </div>
                                        <div className="card-body">
                                            <div className="mb-3">
                                                <select
                                                    className="form-select"
                                                    value={poFilter}
                                                    onChange={(e) => setPoFilter(e.target.value)}
                                                >
                                                    <option value="All">All Projects</option>
                                                    <option value="Alpha">Alpha</option>
                                                    <option value="Beta">Beta</option>
                                                    <option value="Gamma">Gamma</option>
                                                </select>
                                            </div>
                                            <div className="d-flex justify-content-center mb-3">
                                                <div style={{ width: '200px', height: '200px' }}>
                                                    <Pie
                                                        data={poPieData}
                                                        options={{ onClick: () => setSelectedPO(filteredPOs) }}
                                                    />
                                                </div>
                                            </div>
                                            <div className="text-center">
                                                <p className="h5">Total POs: {poSummary.total}</p>
                                                <p>New: {poSummary.new} | In Progress: {poSummary.inProgress} | Completed: {poSummary.completed}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Middle Row */}
                            <div className="row g-4 mb-4">
                                {/* Supplier-wise Orders */}
                                <div className="col-lg-4">
                                    <div className="card shadow-sm">
                                        <div className="card-header d-flex justify-content-between align-items-center">
                                            <h5 className="card-title mb-0">Supplier-wise Orders</h5>
                                            <select
                                                className="form-select w-auto"
                                                value={supplierSort}
                                                onChange={(e) => setSupplierSort(e.target.value)}
                                            >
                                                <option value="orders">By Orders</option>
                                                <option value="value">By Value</option>
                                            </select>
                                        </div>
                                        <div className="card-body">
                                            <div style={{ height: '200px' }}>
                                                <Bar data={supplierBarData} options={{ indexAxis: 'y' }} />
                                            </div>
                                            <div className="table-responsive mt-3">
                                                <table className="table table-hover">
                                                    <thead>
                                                        <tr>
                                                            <th>Supplier</th>
                                                            <th>Orders</th>
                                                            <th>Value</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {sortedSuppliers.map((supplier, idx) => (
                                                            <tr
                                                                key={idx}
                                                                style={{ cursor: 'pointer' }}
                                                                onClick={() => setSelectedSupplier(supplier)}
                                                            >
                                                                <td>{supplier.name}</td>
                                                                <td>{supplier.orders}</td>
                                                                <td>${supplier.value.toLocaleString()}</td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Pending Deliveries */}
                                <div className="col-lg-4">
                                    <div className="card shadow-sm">
                                        <div className="card-header">
                                            <h5 className="card-title mb-0">Pending Deliveries</h5>
                                        </div>
                                        <div className="card-body">
                                            <div className="table-responsive">
                                                <table className="table table-hover">
                                                    <thead>
                                                        <tr>
                                                            <th>Supplier</th>
                                                            <th>PO Number</th>
                                                            <th>Expected Date</th>
                                                            <th>Actions</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {pendingDeliveries.map((delivery, idx) => (
                                                            <tr key={idx}>
                                                                <td>{delivery.supplier}</td>
                                                                <td>{delivery.po}</td>
                                                                <td>
                                                                    <span className={delivery.delayed ? 'text-danger' : ''}>
                                                                        {delivery.expected}
                                                                    </span>
                                                                </td>
                                                                <td>
                                                                    <button
                                                                        className="btn btn-link text-primary p-0 me-2"
                                                                        onClick={() => alert(`Send follow-up email for ${delivery.po}`)}
                                                                    >
                                                                        <FaEnvelope />
                                                                    </button>
                                                                    <button
                                                                        className="btn btn-link text-primary p-0"
                                                                        onClick={() => alert(`Update date for ${delivery.po}`)}
                                                                    >
                                                                        <FaCalendarAlt />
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

                                {/* GRNs Awaiting Verification */}
                                <div className="col-lg-4">
                                    <div className="card shadow-sm">
                                        <div className="card-header d-flex justify-content-between align-items-center">
                                            <h5 className="card-title mb-0">GRNs Awaiting Verification</h5>
                                            <span className="badge bg-primary">{grns.filter(g => g.status === 'Pending').length} Pending</span>
                                        </div>
                                        <div className="card-body" style={{ maxHeight: '300px', overflowY: 'auto' }}>
                                            {grns.map((grn, idx) => (
                                                <div key={idx} className="mb-3 p-3 bg-primary bg-opacity-10 rounded border-start border-4 border-primary">
                                                    <div className="d-flex justify-content-between">
                                                        <span className="fw-medium">{grn.id}</span>
                                                        <span className="small text-muted">PO: {grn.po}</span>
                                                    </div>
                                                    <div className="mt-1 small">
                                                        <p>Date: {grn.date}</p>
                                                        <p>Status: <span className={`badge ${grn.status === 'Pending' ? 'bg-warning' : 'bg-success'}`}>{grn.status}</span></p>
                                                    </div>
                                                    <div className="mt-2 d-flex gap-2">
                                                        <button
                                                            className="flex-grow-1 btn btn-primary btn-sm"
                                                        >
                                                            <FaPaperclip className="me-1" /> Documents
                                                        </button>
                                                        {grn.status === 'Pending' && (
                                                            <button
                                                                className="flex-grow-1 btn btn-success btn-sm"
                                                                onClick={() => alert(`Mark ${grn.id} as verified`)}
                                                            >
                                                                <FaCheck className="me-1" /> Verify
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Bottom Row */}
                            <div className="row g-4">
                                {/* Low Stock Alerts */}
                                <div className="col-lg-4">
                                    <div className="card shadow-sm">
                                        <div className="card-header">
                                            <h5 className="card-title mb-0">Low Stock Alerts</h5>
                                        </div>
                                        <div className="card-body">
                                            {lowStockItems.map((item, idx) => (
                                                <div key={idx} className="mb-3 p-3 bg-danger bg-opacity-10 rounded border-start border-4 border-danger">
                                                    <div className="d-flex justify-content-between">
                                                        <span className="fw-medium">{item.name}</span>
                                                        <span className="badge bg-danger bg-opacity-25 text-danger">Low Stock</span>
                                                    </div>
                                                    <div className="mt-1 small">
                                                        <p>Current: <strong>{item.current}</strong></p>
                                                        <p>Reorder: <strong>{item.reorder}</strong></p>
                                                    </div>
                                                    <button
                                                        className="mt-2 w-100 btn btn-primary btn-sm"
                                                        onClick={() => alert(`Raise purchase request for ${item.name}`)}
                                                    >
                                                        Raise Request
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Purchase Timeline */}
                                <div className="col-lg-8">
                                    <div className="card shadow-sm">
                                        <div className="card-header">
                                            <h5 className="card-title mb-0">Purchase Timeline</h5>
                                        </div>
                                        <div className="card-body">
                                            <div className="d-flex justify-content-between">
                                                {timelineData.map((stage, idx) => (
                                                    <div key={idx} className="text-center flex-grow-1 position-relative">
                                                        <div
                                                            className={`rounded-circle mx-auto mb-2 ${stage.status === 'Completed' ? 'bg-success' : stage.status === 'In Progress' ? 'bg-warning' : 'bg-secondary'}`}
                                                            style={{ width: '30px', height: '30px' }}
                                                        ></div>
                                                        <p className="small">{stage.stage}</p>
                                                        <p className="small text-muted">{stage.date || 'Pending'}</p>
                                                        {idx < timelineData.length - 1 && (
                                                            <div
                                                                className="position-absolute top-0 start-50 translate-middle-x bg-secondary"
                                                                style={{ width: '50%', height: '2px', top: '15px' }}
                                                            ></div>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Modals */}
                    <POModal poList={selectedPO} onClose={() => setSelectedPO(null)} />
                    <SupplierModal supplier={selectedSupplier} onClose={() => setSelectedSupplier(null)} />
                </div>
            </div>
        </div>
    );
};

export default PurchaseDashboard;