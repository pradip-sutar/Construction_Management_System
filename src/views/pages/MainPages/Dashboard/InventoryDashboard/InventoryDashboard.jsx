import { useState } from 'react';
import {
    FaSearch,
    FaExclamationTriangle,
    FaTruck,
    FaCheck,
    FaPlusCircle,
    FaCog
} from 'react-icons/fa';
import 'bootstrap/dist/css/bootstrap.min.css';

const InventoryDashboard = () => {
    // State for interactivity
    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });
    const [selectedItem, setSelectedItem] = useState(null);
    const [notifications, setNotifications] = useState([
        { id: 1, type: 'Low Stock Alert', message: 'Cement (OPC) is below reorder level', time: '2 hours ago', read: false },
        { id: 2, type: 'Expiry Alert', message: '3 items expiring within 30 days', time: '1 day ago', read: false },
        { id: 3, type: 'GRN Created', message: 'GRN00125 created for PO79001', time: '2 days ago', read: false },
        { id: 4, type: 'Issue Resolved', message: 'Damaged Plywood Sheets issue resolved', time: '3 days ago', read: false }
    ]);

    // Mock data
    const projects = [
        { name: 'Project Alpha', items: 245, value: 157000 },
        { name: 'Project Beta', items: 189, value: 98500 },
        { name: 'Project Gamma', items: 312, value: 203400 },
        { name: 'Project Gamma', items: 312, value: 203400 },
        { name: 'Project Gamma', items: 312, value: 203400 }
    ];

    const itemMaster = [
        { code: 'IT001', description: 'Cement (OPC)', uom: 'Bags', category: 'Materials' },
        { code: 'IT002', description: 'Steel Bars (8mm)', uom: 'Tons', category: 'Materials' },
        { code: 'IT003', description: 'Safety Helmets', uom: 'Nos', category: 'Safety' },
        { code: 'IT004', description: 'Electrical Cables', uom: 'Meters', category: 'Electrical' }
    ];

    const lowStockItems = [
        { name: 'Cement (OPC)', current: 15, reorder: 50, expiry: '2025-07-10' },
        { name: 'Safety Gloves', current: 8, reorder: 20, expiry: 'N/A' },
        { name: 'Plywood Sheets', current: 5, reorder: 25, expiry: 'N/A' }
    ];

    const issuesRegister = [
        { type: 'Shortage', item: 'Electrical Cables', reporter: 'John Doe', status: 'Open' },
        { type: 'Damage', item: 'Plywood Sheets', reporter: 'Sarah Kim', status: 'Closed' },
        { type: 'Quality', item: 'Steel Bars (8mm)', reporter: 'Michael Chen', status: 'Open' }
    ];

    const consumptionData = [
        { item: 'Cement (OPC)', qty: 80 },
        { item: 'Steel Bars (8mm)', qty: 50 },
        { item: 'Plywood Sheets', qty: 30 },
        { item: 'Bricks', qty: 150 }
    ];

    const pendingGRNs = [
        { id: 'GRN00123', po: 'PO78954', supplier: 'ABC Materials', arrival: '2025-05-07' },
        { id: 'GRN00124', po: 'PO78965', supplier: 'XYZ Traders', arrival: '2025-05-08' },
        { id: 'GRN00125', po: 'PO79001', supplier: 'Safety Plus', arrival: '2025-05-10' }
    ];

    const stockData = { available: 5420, rejected: 142, returned: 78 };

    // Sorting function
    const sortData = (data, key, direction) => {
        return [...data].sort((a, b) => {
            if (a[key] < b[key]) return direction === 'asc' ? -1 : 1;
            if (a[key] > b[key]) return direction === 'asc' ? 1 : -1;
            return 0;
        });
    };

    const handleSort = (key) => {
        setSortConfig({
            key,
            direction: sortConfig.key === key && sortConfig.direction === 'asc' ? 'desc' : 'asc'
        });
    };

    // Filter item master based on search
    const filteredItems = itemMaster.filter(item =>
        item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.code.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Mark notification as read
    const markNotificationRead = (id) => {
        setNotifications(notifications.map(notif =>
            notif.id === id ? { ...notif, read: true } : notif
        ));
    };

    // Mark all notifications as read
    const markAllNotificationsRead = () => {
        setNotifications(notifications.map(notif => ({ ...notif, read: true })));
    };

    // Modal for item details
    const ItemModal = ({ item, onClose }) => {
        if (!item) return null;
        return (
            <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">Item Details</h5>
                            <button type="button" className="btn-close" onClick={onClose} aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            <p><strong>Code:</strong> {item.code}</p>
                            <p><strong>Description:</strong> {item.description}</p>
                            <p><strong>UoM:</strong> {item.uom}</p>
                            <p><strong>Category:</strong> {item.category}</p>
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" onClick={onClose}>Close</button>
                            <button
                                type="button"
                                className="btn btn-primary"
                                onClick={() => alert('Edit functionality to be implemented')}
                            >
                                Edit
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className='page-wrapper'>
            <div className='container-fluid'>
                <div className="container-fluid bg-light py-4">
                    {/* Title and Quick Actions */}
                    <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mb-4">
                        <div>
                            <h1 className="h3 mb-1 text-dark">Inventory Dashboard</h1>
                            <p className="text-muted small">Manage your inventory efficiently</p>
                        </div>
                    </div>

                    {/* Dashboard Widgets */}
                    <div className="row g-4 mb-4">
                        {/* Project Inventory Widget */}
                        <div className="col-lg-6">
                            <div className="card shadow-sm">
                                <div className="card-header d-flex justify-content-between align-items-center">
                                    <h5 className="card-title mb-0">Total Inventory (Projectwise)</h5>
                                    <div>
                                        <button className="btn btn-outline-secondary btn-sm me-2">Filter</button>
                                        <button className="btn btn-outline-primary btn-sm">Export</button>
                                    </div>
                                </div>
                                <div className="card-body">
                                    <div className="table-responsive">
                                        <table className="table table-hover">
                                            <thead>
                                                <tr>
                                                    <th
                                                        onClick={() => handleSort('name')}
                                                        style={{ cursor: 'pointer' }}
                                                    >
                                                        Project Name {sortConfig.key === 'name' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                                                    </th>
                                                    <th>No. of Items</th>
                                                    <th>Total Stock Value</th>
                                                    <th>Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {sortData(projects, sortConfig.key, sortConfig.direction).map((project, idx) => (
                                                    <tr key={idx}>
                                                        <td>{project.name}</td>
                                                        <td>{project.items}</td>
                                                        <td>${project.value.toLocaleString()}</td>
                                                        <td>
                                                            <button className="btn btn-link text-primary p-0">View</button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Item Master Overview */}
                        <div className="col-lg-6">
                            <div className="card shadow-sm">
                                <div className="card-header d-flex justify-content-between align-items-center">
                                    <h5 className="card-title mb-0">Item Master Overview</h5>
                                    <div className="input-group w-auto">
                                        <span className="input-group-text"><FaSearch /></span>
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Search items..."
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            aria-label="Search items"
                                        />
                                    </div>
                                </div>
                                <div className="card-body">
                                    <div className="table-responsive">
                                        <table className="table table-hover">
                                            <thead>
                                                <tr>
                                                    <th
                                                        onClick={() => handleSort('code')}
                                                        style={{ cursor: 'pointer' }}
                                                    >
                                                        Item Code {sortConfig.key === 'code' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                                                    </th>
                                                    <th>Description</th>
                                                    <th>UoM</th>
                                                    <th>Category</th>
                                                    <th>Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {sortData(filteredItems, sortConfig.key, sortConfig.direction).map((item, idx) => (
                                                    <tr key={idx}>
                                                        <td>{item.code}</td>
                                                        <td>{item.description}</td>
                                                        <td>{item.uom}</td>
                                                        <td>{item.category}</td>
                                                        <td>
                                                            <button
                                                                className="btn btn-link text-primary p-0 me-2"
                                                                onClick={() => setSelectedItem(item)}
                                                                aria-label={`View details for ${item.description}`}
                                                            >
                                                                View
                                                            </button>
                                                            <button className="btn btn-link text-secondary p-0">Edit</button>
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

                    <div className="row g-4 mb-4">
                        {/* Current Stock Levels */}
                        <div className="col-lg-4">
                            <div className="card shadow-sm">
                                <div className="card-header">
                                    <h5 className="card-title mb-0">Current Stock Levels</h5>
                                </div>
                                <div className="card-body">
                                    <div className="row g-3 mb-4">
                                        <div className="col-4">
                                            <div className="bg-success bg-opacity-10 p-3 rounded text-center">
                                                <p className="text-success small mb-1">Available</p>
                                                <p className="h5 mb-0 text-success">{stockData.available}</p>
                                            </div>
                                        </div>
                                        <div className="col-4">
                                            <div className="bg-danger bg-opacity-10 p-3 rounded text-center">
                                                <p className="text-danger small mb-1">Rejected</p>
                                                <p className="h5 mb-0 text-danger">{stockData.rejected}</p>
                                            </div>
                                        </div>
                                        <div className="col-4">
                                            <div className="bg-warning bg-opacity-10 p-3 rounded text-center">
                                                <p className="text-warning small mb-1">Returned</p>
                                                <p className="h5 mb-0 text-warning">{stockData.returned}</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="d-flex justify-content-center">
                                        <div className="position-relative" style={{ width: '12rem', height: '12rem' }}>
                                            <div className="rounded-circle border border-5 border-success d-flex align-items-center justify-content-center h-100 w-100">
                                                <div className="text-center">
                                                    <p className="h3 mb-1">{Math.round((stockData.available / (stockData.available + stockData.rejected + stockData.returned)) * 100)}%</p>
                                                    <p className="text-muted small">Available</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mt-4 text-center">
                                        <button className="btn btn-primary">View Details</button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Low Stock & Expiry Alerts */}
                        <div className="col-lg-4">
                            <div className="card shadow-sm">
                                <div className="card-header d-flex justify-content-between align-items-center">
                                    <h5 className="card-title mb-0">Low Stock & Expiry Alerts</h5>
                                    <span className="badge bg-danger">{lowStockItems.length} Alerts</span>
                                </div>
                                <div className="card-body" style={{ maxHeight: '25rem', overflowY: 'auto' }}>
                                    {lowStockItems.map((item, idx) => (
                                        <div key={idx} className="mb-3 p-3 bg-danger bg-opacity-10 rounded border-start border-4 border-danger">
                                            <div className="d-flex justify-content-between">
                                                <span className="fw-medium">{item.name}</span>
                                                <span className="badge bg-danger bg-opacity-25 text-danger">Low Stock</span>
                                            </div>
                                            <div className="mt-1 d-flex justify-content-between small">
                                                <span>Current: <strong>{item.current}</strong></span>
                                                <span>Reorder: <strong>{item.reorder}</strong></span>
                                                {item.expiry !== 'N/A' && (
                                                    <span>Expires: <strong className="text-danger">{item.expiry}</strong></span>
                                                )}
                                            </div>
                                            <button className="mt-2 w-100 btn btn-primary btn-sm">
                                                Raise Purchase Request
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Issues Register */}
                        <div className="col-lg-4">
                            <div className="card shadow-sm">
                                <div className="card-header d-flex justify-content-between align-items-center">
                                    <h5 className="card-title mb-0">Issues Register: Last 7 Days</h5>
                                    <button className="btn btn-outline-secondary btn-sm">View All</button>
                                </div>
                                <div className="card-body" style={{ maxHeight: '25rem', overflowY: 'auto' }}>
                                    {issuesRegister.map((issue, idx) => (
                                        <div key={idx} className="mb-3 p-3 bg-warning bg-opacity-10 rounded border-start border-4 border-warning">
                                            <div className="d-flex justify-content-between align-items-center">
                                                <span className="fw-medium">{issue.item}</span>
                                                <span className={`badge ${issue.status === 'Open' ? 'bg-warning' : 'bg-success'}`}>
                                                    {issue.status}
                                                </span>
                                            </div>
                                            <div className="mt-1 small text-muted">
                                                <span>{issue.type} reported by {issue.reporter}</span>
                                            </div>
                                            <div className="mt-2 d-flex gap-2">
                                                <button className="flex-grow-1 btn btn-primary btn-sm">
                                                    View Details
                                                </button>
                                                {issue.status === 'Open' && (
                                                    <button className="flex-grow-1 btn btn-success btn-sm">
                                                        Resolve
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="row g-4">
                        {/* Stock Consumption Rate */}
                        <div className="col-lg-4">
                            <div className="card shadow-sm">
                                <div className="card-header d-flex justify-content-between align-items-center">
                                    <h5 className="card-title mb-0">Stock Consumption Rate</h5>
                                    <div className="btn-group">
                                        <button className="btn btn-outline-primary btn-sm">Daily</button>
                                        <button className="btn btn-outline-secondary btn-sm">Weekly</button>
                                        <button className="btn btn-outline-secondary btn-sm">Monthly</button>
                                    </div>
                                </div>
                                <div className="card-body">
                                    {consumptionData.map((item, idx) => (
                                        <div key={idx} className="mb-3">
                                            <div className="d-flex justify-content-between mb-1 small">
                                                <span className="fw-medium">{item.item}</span>
                                                <span className="text-muted">{item.qty} units</span>
                                            </div>
                                            <div className="progress" style={{ height: '10px' }}>
                                                <div
                                                    className="progress-bar bg-primary"
                                                    role="progressbar"
                                                    style={{ width: `${(item.qty / Math.max(...consumptionData.map(d => d.qty)) * 100)}%` }}
                                                    aria-valuenow={item.qty}
                                                    aria-valuemin="0"
                                                    aria-valuemax={Math.max(...consumptionData.map(d => d.qty))}
                                                ></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Incoming Stock */}
                        <div className="col-lg-4">
                            <div className="card shadow-sm">
                                <div className="card-header d-flex justify-content-between align-items-center">
                                    <h5 className="card-title mb-0">Incoming Stock (Pending GRNs)</h5>
                                    <span className="badge bg-primary">{pendingGRNs.length} Pending</span>
                                </div>
                                <div className="card-body" style={{ maxHeight: '16rem', overflowY: 'auto' }}>
                                    {pendingGRNs.map((grn, idx) => (
                                        <div key={idx} className="mb-3 p-3 bg-primary bg-opacity-10 rounded border-start border-4 border-primary">
                                            <div className="d-flex justify-content-between">
                                                <span className="fw-medium">{grn.id}</span>
                                                <span className="small text-muted">PO: {grn.po}</span>
                                            </div>
                                            <div className="mt-1 small">
                                                <p>{grn.supplier}</p>
                                                <p className="text-muted">Expected: {grn.arrival}</p>
                                            </div>
                                            <div className="mt-2 d-flex gap-2">
                                                <button className="flex-grow-1 btn btn-success btn-sm d-flex align-items-center justify-content-center">
                                                    <FaCheck className="me-1" /> Mark Received
                                                </button>
                                                <button className="flex-grow-1 btn btn-primary btn-sm">
                                                    View Details
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Notifications */}
                        <div className="col-lg-4">
                            <div className="card shadow-sm">
                                <div className="card-header d-flex justify-content-between align-items-center">
                                    <h5 className="card-title mb-0">Notifications</h5>
                                    <button
                                        className="btn btn-link text-primary p-0"
                                        onClick={markAllNotificationsRead}
                                    >
                                        Mark All Read
                                    </button>
                                </div>
                                <div className="card-body" style={{ maxHeight: '16rem', overflowY: 'auto' }}>
                                    {notifications.map((notif, idx) => (
                                        <div
                                            key={notif.id}
                                            onClick={() => markNotificationRead(notif.id)}
                                            className={`mb-2 p-3 rounded border-start border-4 cursor-pointer ${notif.read
                                                    ? 'bg-light border-secondary'
                                                    : {
                                                        'Low Stock Alert': 'bg-warning bg-opacity-10 border-warning',
                                                        'Expiry Alert': 'bg-danger bg-opacity-10 border-danger',
                                                        'GRN Created': 'bg-primary bg-opacity-10 border-primary',
                                                        'Issue Resolved': 'bg-success bg-opacity-10 border-success'
                                                    }[notif.type]
                                                }`}
                                        >
                                            <div className="d-flex">
                                                {notif.type === 'Low Stock Alert' && <FaExclamationTriangle className="text-warning me-2" />}
                                                {notif.type === 'Expiry Alert' && <FaExclamationTriangle className="text-danger me-2" />}
                                                {notif.type === 'GRN Created' && <FaTruck className="text-primary me-2" />}
                                                {notif.type === 'Issue Resolved' && <FaCheck className="text-success me-2" />}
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

                    {/* Item Modal */}
                    <ItemModal item={selectedItem} onClose={() => setSelectedItem(null)} />
                </div>
            </div>
        </div>
    );
};

export default InventoryDashboard;