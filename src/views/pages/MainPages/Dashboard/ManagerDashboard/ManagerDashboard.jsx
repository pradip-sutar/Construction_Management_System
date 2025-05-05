import { useState } from 'react';
import {
    FaBars,
    FaBell,
    FaSync,
    FaFilter,
    FaStar,
    FaCheck,
    FaExclamationTriangle,
    FaFileExport,
    FaCog,
    FaQuestionCircle,
    FaCamera,
    FaChartPie,
    FaChartBar,
    FaTasks
} from 'react-icons/fa';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Pie, Bar } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const ManagerDashboard = () => {
    // State for interactivity
    const [projectFilter, setProjectFilter] = useState('All');
    const [boqFilter, setBoqFilter] = useState('All');
    const [manpowerView, setManpowerView] = useState('Weekly');
    const [purchaseFilter, setPurchaseFilter] = useState('All');
    const [selectedProject, setSelectedProject] = useState(null);
    const [selectedMilestone, setSelectedMilestone] = useState(null);
    const [selectedBudget, setSelectedBudget] = useState(null);
    const [selectedBoq, setSelectedBoq] = useState(null);
    const [selectedContractor, setSelectedContractor] = useState(null);
    const [selectedReport, setSelectedReport] = useState(null);
    const [notifications, setNotifications] = useState([
        { id: 1, type: 'Approval Required', message: 'PO78954 needs approval', time: '2 hours ago', read: false },
        { id: 2, type: 'Issue Reported', message: 'Delay in Project Alpha milestone', time: '5 hours ago', read: false },
        { id: 3, type: 'System Alert', message: 'BOQ pending for Project Beta', time: '1 day ago', read: false }
    ]);
    const [lastUpdated, setLastUpdated] = useState(new Date().toLocaleString());

    // Mock data
    const projects = {
        total: 5,
        status: [
            { name: 'Project Alpha', status: 'On Track' },
            { name: 'Project Beta', status: 'Delayed' },
            { name: 'Project Gamma', status: 'On Track' },
            { name: 'Project Delta', status: 'Critical' },
            { name: 'Project Epsilon', status: 'On Track' }
        ]
    };

    const milestones = [
        { name: 'Foundation', start: '2025-04-01', end: '2025-05-10', completed: 80, expectedEnd: '2025-05-08' },
        { name: 'Framing', start: '2025-05-11', end: '2025-06-20', completed: 50, expectedEnd: '2025-06-15' },
        { name: 'Roofing', start: '2025-06-21', end: '2025-07-30', completed: 20, expectedEnd: '2025-08-05' }
    ];

    const budget = [
        { project: 'Project Alpha', allocated: 100000, actual: 95000 },
        { project: 'Project Beta', allocated: 120000, actual: 130000 },
        { project: 'Project Gamma', allocated: 80000, actual: 78000 }
    ];

    const boq = {
        approved: 15,
        pending: 5,
        details: [
            { project: 'Project Alpha', status: 'Approved' },
            { project: 'Project Beta', status: 'Pending' },
            { project: 'Project Gamma', status: 'Approved' }
        ]
    };

    const manpower = [
        {
            project: 'Project Alpha',
            workers: [
                { role: 'Mason', count: 20 },
                { role: 'Electrician', count: 10 },
                { role: 'Supervisor', count: 5 }
            ]
        },
        {
            project: 'Project Beta',
            workers: [
                { role: 'Mason', count: 15 },
                { role: 'Plumber', count: 8 },
                { role: 'Supervisor', count: 3 }
            ]
        }
    ];

    const contractors = [
        { name: 'ABC Builders', project: 'Project Alpha', rating: 4.5, completion: 90 },
        { name: 'XYZ Contractors', project: 'Project Beta', rating: 3.0, completion: 60 },
        { name: 'Safety Plus', project: 'Project Gamma', rating: 4.0, completion: 80 }
    ];

    const purchases = [
        { po: 'PO78954', project: 'Project Alpha', supplier: 'ABC Materials', status: 'Pending', grn: 'Not Received' },
        { po: 'PO78965', project: 'Project Beta', supplier: 'XYZ Traders', status: 'Approved', grn: 'Received' },
        { po: 'PO79001', project: 'Project Gamma', supplier: 'Safety Plus', status: 'Completed', grn: 'Received' }
    ];

    const siteReports = [
        {
            date: '2025-05-05',
            project: 'Project Alpha',
            summary: 'Completed foundation pouring, 20 masons on site, 50 bags cement used',
            photos: ['https://via.placeholder.com/100']
        },
        {
            date: '2025-05-04',
            project: 'Project Beta',
            summary: 'Started framing, 15 workers, 2 tons steel used',
            photos: ['https://via.placeholder.com/100']
        }
    ];

    // Interactivity functions
    const filteredProjects = projects.status.filter(p => projectFilter === 'All' || p.name.includes(projectFilter));
    const filteredBoqs = boq.details.filter(b => boqFilter === 'All' || b.project === boqFilter);
    const filteredPurchases = purchases.filter(p => purchaseFilter === 'All' || p.supplier === purchaseFilter);

    const markNotificationRead = (id) => {
        setNotifications(notifications.map(notif => notif.id === id ? { ...notif, read: true } : notif));
    };

    // Chart data
    const projectPieData = {
        labels: ['On Track', 'Delayed', 'Critical'],
        datasets: [{
            data: [
                filteredProjects.filter(p => p.status === 'On Track').length,
                filteredProjects.filter(p => p.status === 'Delayed').length,
                filteredProjects.filter(p => p.status === 'Critical').length
            ],
            backgroundColor: ['#28a745', '#ffc107', '#dc3545']
        }]
    };

    const budgetChartData = {
        labels: budget.map(b => b.project),
        datasets: [
            {
                type: 'bar',
                label: 'Allocated ($)',
                data: budget.map(b => b.allocated),
                backgroundColor: '#007bff'
            },
            {
                type: 'bar',
                label: 'Actual ($)',
                data: budget.map(b => b.actual),
                backgroundColor: '#6c757d'
            },
            {
                type: 'line',
                label: 'Variance ($)',
                data: budget.map(b => b.actual - b.allocated),
                borderColor: '#dc3545',
                fill: false
            }
        ]
    };

    const boqDonutData = {
        labels: ['Approved', 'Pending'],
        datasets: [{
            data: [boq.approved, boq.pending],
            backgroundColor: ['#28a745', '#ffc107']
        }]
    };

    const manpowerChartData = {
        labels: manpower.map(m => m.project),
        datasets: [
            { label: 'Mason', data: manpower.map(m => m.workers.find(w => w.role === 'Mason')?.count || 0), backgroundColor: '#007bff' },
            { label: 'Electrician', data: manpower.map(m => m.workers.find(w => w.role === 'Electrician')?.count || 0), backgroundColor: '#28a745' },
            { label: 'Plumber', data: manpower.map(m => m.workers.find(w => w.role === 'Plumber')?.count || 0), backgroundColor: '#ffc107' },
            { label: 'Supervisor', data: manpower.map(m => m.workers.find(w => w.role === 'Supervisor')?.count || 0), backgroundColor: '#dc3545' }
        ]
    };

    // Modals
    const ProjectModal = ({ projectList, onClose }) => {
        if (!projectList) return null;
        return (
            <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                <div className="modal-dialog modal-lg">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">My Projects</h5>
                            <button type="button" className="btn-close" onClick={onClose} aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            <div className="table-responsive">
                                <table className="table table-hover">
                                    <thead>
                                        <tr>
                                            <th>Project Name</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {projectList.map((p, idx) => (
                                            <tr key={idx}>
                                                <td>{p.name}</td>
                                                <td>
                                                    <span className={`badge ${p.status === 'On Track' ? 'bg-success' : p.status === 'Delayed' ? 'bg-warning' : 'bg-danger'}`}>
                                                        {p.status}
                                                    </span>
                                                </td>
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

    const MilestoneModal = ({ milestone, onClose }) => {
        if (!milestone) return null;
        return (
            <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">{milestone.name} Details</h5>
                            <button type="button" className="btn-close" onClick={onClose} aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            <p><strong>Start Date:</strong> {milestone.start}</p>
                            <p><strong>End Date:</strong> {milestone.end}</p>
                            <p><strong>Expected End:</strong> {milestone.expectedEnd}</p>
                            <p><strong>Completed:</strong> {milestone.completed}%</p>
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" onClick={onClose}>Close</button>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    const BudgetModal = ({ budget, onClose }) => {
        if (!budget) return null;
        return (
            <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">{budget.project} Budget Breakdown</h5>
                            <button type="button" className="btn-close" onClick={onClose} aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            <p><strong>Allocated:</strong> ${budget.allocated.toLocaleString()}</p>
                            <p><strong>Actual:</strong> ${budget.actual.toLocaleString()}</p>
                            <p><strong>Variance:</strong> ${(budget.actual - budget.allocated).toLocaleString()}</p>
                            <p><strong>Breakdown:</strong> Materials ($50,000), Manpower ($30,000), Contractors ($15,000)</p>
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" onClick={onClose}>Close</button>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    const BoqModal = ({ boqList, onClose }) => {
        if (!boqList) return null;
        return (
            <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">BOQ Status</h5>
                            <button type="button" className="btn-close" onClick={onClose} aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            <div className="table-responsive">
                                <table className="table table-hover">
                                    <thead>
                                        <tr>
                                            <th>Project</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {boqList.map((b, idx) => (
                                            <tr key={idx}>
                                                <td>{b.project}</td>
                                                <td>
                                                    <span className={`badge ${b.status === 'Approved' ? 'bg-success' : 'bg-warning'}`}>
                                                        {b.status}
                                                    </span>
                                                </td>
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

    const ContractorModal = ({ contractor, onClose }) => {
        if (!contractor) return null;
        return (
            <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">{contractor.name} Details</h5>
                            <button type="button" className="btn-close" onClick={onClose} aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            <p><strong>Project:</strong> {contractor.project}</p>
                            <p><strong>Rating:</strong> {contractor.rating}/5</p>
                            <p><strong>Completion:</strong> {contractor.completion}%</p>
                            <p><strong>Feedback:</strong> Reliable, meets deadlines (simulated)</p>
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" onClick={onClose}>Close</button>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    const ReportModal = ({ report, onClose }) => {
        if (!report) return null;
        return (
            <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                <div className="modal-dialog modal-lg">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">Site Incharge Report - {report.project}</h5>
                            <button type="button" className="btn-close" onClick={onClose} aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            <p><strong>Date:</strong> {report.date}</p>
                            <p><strong>Summary:</strong> {report.summary}</p>
                            <div className="d-flex gap-2">
                                {report.photos.map((photo, idx) => (
                                    <img
                                        key={idx}
                                        src={photo}
                                        alt="Site report"
                                        className="img-fluid rounded"
                                        style={{ width: '100px', cursor: 'pointer' }}
                                        onClick={() => alert('Enlarge photo')}
                                    />
                                ))}
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button
                                className="btn btn-success me-2"
                                onClick={() => alert('Mark as reviewed')}
                            >
                                Mark Reviewed
                            </button>
                            <button
                                className="btn btn-warning"
                                onClick={() => alert('Flag issue for follow-up')}
                            >
                                Flag Issue
                            </button>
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
                                {/* My Projects Overview */}
                                <div className="col-lg-4 col-md-6">
                                    <div className="card shadow-sm" style={{ borderRadius: '0.5rem' }}>
                                        <div className="card-header d-flex justify-content-between align-items-center" style={{ backgroundColor: '#007bff', color: '#FFFFFF' }}>
                                            <h5 className="card-title mb-0">My Projects Overview</h5>
                                            <select
                                                className="form-select w-auto"
                                                value={projectFilter}
                                                onChange={(e) => setProjectFilter(e.target.value)}
                                            >
                                                <option value="All">All</option>
                                                <option value="Alpha">Project Alpha</option>
                                                <option value="Beta">Project Beta</option>
                                                <option value="Gamma">Project Gamma</option>
                                            </select>
                                        </div>
                                        <div className="card-body">
                                            <div className="text-center mb-3">
                                                <h3 style={{ fontWeight: 'bold' }}>{projects.total}</h3>
                                                <p>Total Projects</p>
                                            </div>
                                            <div style={{ height: '200px' }}>
                                                <Pie
                                                    data={projectPieData}
                                                    options={{
                                                        plugins: {
                                                            tooltip: {
                                                                callbacks: {
                                                                    label: (context) => {
                                                                        const label = context.label;
                                                                        const projectsInStatus = filteredProjects.filter(p => p.status === label).map(p => p.name).join(', ');
                                                                        return `${label}: ${context.raw} (${projectsInStatus})`;
                                                                    }
                                                                }
                                                            }
                                                        },
                                                        onClick: () => setSelectedProject(filteredProjects)
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Milestone Completion */}
                                <div className="col-lg-8 col-md-6">
                                    <div className="card shadow-sm" style={{ borderRadius: '0.5rem' }}>
                                        <div className="card-header" style={{ backgroundColor: '#007bff', color: '#FFFFFF' }}>
                                            <h5 className="card-title mb-0">Milestone Completion</h5>
                                        </div>
                                        <div className="card-body">
                                            {milestones.map((milestone, idx) => {
                                                const status = new Date(milestone.end) > new Date(milestone.expectedEnd) ? 'critical' : milestone.completed >= 80 ? 'on-time' : 'behind';
                                                return (
                                                    <div key={idx} className="mb-3" style={{ cursor: 'pointer' }} onClick={() => setSelectedMilestone(milestone)}>
                                                        <div className="d-flex justify-content-between mb-1">
                                                            <span>{milestone.name}</span>
                                                            <span>{milestone.completed}%</span>
                                                        </div>
                                                        <div className="progress" style={{ height: '20px' }} title={`Expected: ${milestone.expectedEnd}, Actual: ${milestone.end}`}>
                                                            <div
                                                                className={`progress-bar ${status === 'on-time' ? 'bg-success' : status === 'behind' ? 'bg-warning' : 'bg-danger'}`}
                                                                style={{ width: `${milestone.completed}%` }}
                                                                aria-valuenow={milestone.completed}
                                                                aria-valuemin="0"
                                                                aria-valuemax="100"
                                                            >
                                                                {milestone.completed}%
                                                            </div>
                                                        </div>
                                                        <div className="small text-muted">{milestone.start} - {milestone.end}</div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Middle Row */}
                            <div className="row g-4 mb-4">
                                {/* Budget vs. Actual Cost */}
                                <div className="col-lg-4 col-md-6">
                                    <div className="card shadow-sm" style={{ borderRadius: '0.5rem' }}>
                                        <div className="card-header" style={{ backgroundColor: '#007bff', color: '#FFFFFF' }}>
                                            <h5 className="card-title mb-0">Budget vs. Actual Cost</h5>
                                        </div>
                                        <div className="card-body">
                                            <div style={{ height: '250px' }}>
                                                <Bar
                                                    data={budgetChartData}
                                                    options={{
                                                        plugins: {
                                                            tooltip: {
                                                                callbacks: {
                                                                    label: (context) => {
                                                                        const value = context.raw;
                                                                        const label = context.dataset.label;
                                                                        if (label === 'Variance ($)') {
                                                                            const percentage = ((value / budget[context.dataIndex].allocated) * 100).toFixed(2);
                                                                            return `${label}: $${value.toLocaleString()} (${percentage}%)`;
                                                                        }
                                                                        return `${label}: $${value.toLocaleString()}`;
                                                                    }
                                                                }
                                                            }
                                                        },
                                                        onClick: (event, elements) => {
                                                            if (elements.length > 0) {
                                                                const index = elements[0].index;
                                                                setSelectedBudget(budget[index]);
                                                            }
                                                        }
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* BOQ Health */}
                                <div className="col-lg-4 col-md-6">
                                    <div className="card shadow-sm" style={{ borderRadius: '0.5rem' }}>
                                        <div className="card-header d-flex justify-content-between align-items-center" style={{ backgroundColor: '#007bff', color: '#FFFFFF' }}>
                                            <h5 className="card-title mb-0">BOQ Health</h5>
                                            <select
                                                className="form-select w-auto"
                                                value={boqFilter}
                                                onChange={(e) => setBoqFilter(e.target.value)}
                                            >
                                                <option value="All">All</option>
                                                <option value="Project Alpha">Project Alpha</option>
                                                <option value="Project Beta">Project Beta</option>
                                                <option value="Project Gamma">Project Gamma</option>
                                            </select>
                                        </div>
                                        <div className="card-body">
                                            <div style={{ height: '200px' }}>
                                                <Pie
                                                    data={boqDonutData}
                                                    options={{
                                                        cutout: '50%',
                                                        onClick: () => setSelectedBoq(filteredBoqs)
                                                    }}
                                                />
                                            </div>
                                            <div className="text-center">
                                                <p>Approved: {boq.approved}</p>
                                                <p>Pending: {boq.pending}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Manpower Allocation */}
                                <div className="col-lg-4 col-md-6">
                                    <div className="card shadow-sm" style={{ borderRadius: '0.5rem' }}>
                                        <div className="card-header d-flex justify-content-between align-items-center" style={{ backgroundColor: '#007bff', color: '#FFFFFF' }}>
                                            <h5 className="card-title mb-0">Manpower Allocation</h5>
                                            <select
                                                className="form-select w-auto"
                                                value={manpowerView}
                                                onChange={(e) => setManpowerView(e.target.value)}
                                            >
                                                <option value="Weekly">Weekly</option>
                                                <option value="Monthly">Monthly</option>
                                            </select>
                                        </div>
                                        <div className="card-body">
                                            <div style={{ height: '250px' }}>
                                                <Bar
                                                    data={manpowerChartData}
                                                    options={{
                                                        plugins: {
                                                            tooltip: {
                                                                callbacks: {
                                                                    label: (context) => {
                                                                        const role = context.dataset.label;
                                                                        const count = context.raw;
                                                                        const project = manpower[context.dataIndex].project;
                                                                        return `${role}: ${count} (Project: ${project})`;
                                                                    }
                                                                }
                                                            }
                                                        },
                                                        scales: { x: { stacked: true }, y: { stacked: true } }
                                                    }}
                                                />
                                            </div>
                                            <button
                                                className="btn btn-outline-secondary w-100 mt-2"
                                                onClick={() => alert('View detailed manpower report')}
                                            >
                                                Detailed Report
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Bottom Row */}
                            <div className="row g-4">
                                {/* Contractor Performance */}
                                <div className="col-lg-4 col-md-6">
                                    <div className="card shadow-sm" style={{ borderRadius: '0.5rem' }}>
                                        <div className="card-header" style={{ backgroundColor: '#007bff', color: '#FFFFFF' }}>
                                            <h5 className="card-title mb-0">Contractor Performance</h5>
                                        </div>
                                        <div className="card-body">
                                            {contractors.map((contractor, idx) => (
                                                <div
                                                    key={idx}
                                                    className="mb-3 p-3 bg-light rounded"
                                                    style={{ cursor: 'pointer' }}
                                                    onClick={() => setSelectedContractor(contractor)}
                                                >
                                                    <div className="d-flex justify-content-between">
                                                        <span className="fw-medium">{contractor.name}</span>
                                                        <span>{contractor.completion}%</span>
                                                    </div>
                                                    <div className="small text-muted">{contractor.project}</div>
                                                    <div className="mt-1">
                                                        {[...Array(5)].map((_, i) => (
                                                            <FaStar
                                                                key={i}
                                                                className={i < Math.round(contractor.rating) ? 'text-warning' : 'text-muted'}
                                                            />
                                                        ))}
                                                        <span className="ms-2">{contractor.rating}/5</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Purchase Status */}
                                <div className="col-lg-4 col-md-6">
                                    <div className="card shadow-sm" style={{ borderRadius: '0.5rem' }}>
                                        <div className="card-header d-flex justify-content-between align-items-center" style={{ backgroundColor: '#007bff', color: '#FFFFFF' }}>
                                            <h5 className="card-title mb-0">Purchase Status</h5>
                                            <select
                                                className="form-select w-auto"
                                                value={purchaseFilter}
                                                onChange={(e) => setPurchaseFilter(e.target.value)}
                                            >
                                                <option value="All">All</option>
                                                <option value="ABC Materials">ABC Materials</option>
                                                <option value="XYZ Traders">XYZ Traders</option>
                                                <option value="Safety Plus">Safety Plus</option>
                                            </select>
                                        </div>
                                        <div className="card-body">
                                            <div className="table-responsive">
                                                <table className="table table-hover">
                                                    <thead>
                                                        <tr>
                                                            <th>PO Number</th>
                                                            <th>Project</th>
                                                            <th>Supplier</th>
                                                            <th>Status</th>
                                                            <th>GRN</th>
                                                            <th>Actions</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {filteredPurchases.map((purchase, idx) => (
                                                            <tr key={idx} className={purchase.status === 'Pending' ? 'table-warning' : ''}>
                                                                <td>{purchase.po}</td>
                                                                <td>{purchase.project}</td>
                                                                <td>{purchase.supplier}</td>
                                                                <td>
                                                                    <span className={`badge ${purchase.status === 'Pending' ? 'bg-warning' : purchase.status === 'Approved' ? 'bg-primary' : 'bg-success'}`}>
                                                                        {purchase.status}
                                                                    </span>
                                                                </td>
                                                                <td>{purchase.grn}</td>
                                                                <td>
                                                                    {purchase.status === 'Pending' && (
                                                                        <button
                                                                            className="btn btn-success btn-sm"
                                                                            onClick={() => alert(`Approve ${purchase.po}`)}
                                                                        >
                                                                            <FaCheck />
                                                                        </button>
                                                                    )}
                                                                    <button
                                                                        className="btn btn-link text-primary p-0 ms-2"
                                                                        onClick={() => alert(`View GRN details for ${purchase.po}`)}
                                                                    >
                                                                        View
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

                                {/* Latest Site Incharge Reports */}
                                <div className="col-lg-4 col-md-6">
                                    <div className="card shadow-sm" style={{ borderRadius: '0.5rem' }}>
                                        <div className="card-header" style={{ backgroundColor: '#007bff', color: '#FFFFFF' }}>
                                            <h5 className="card-title mb-0">Latest Site Incharge Reports</h5>
                                        </div>
                                        <div className="card-body" style={{ maxHeight: '300px', overflowY: 'auto' }}>
                                            {siteReports.map((report, idx) => (
                                                <div key={idx} className="mb-3 p-3 bg-light rounded" style={{ cursor: 'pointer' }} onClick={() => setSelectedReport(report)}>
                                                    <div className="d-flex justify-content-between">
                                                        <span className="fw-medium">{report.project}</span>
                                                        <span className="small text-muted">{report.date}</span>
                                                    </div>
                                                    <div className="small text-muted mt-1">{report.summary}</div>
                                                    <div className="d-flex gap-2 mt-2">
                                                        {report.photos.map((photo, idx) => (
                                                            <img
                                                                key={idx}
                                                                src={photo}
                                                                alt="Site report"
                                                                className="rounded"
                                                                style={{ width: '50px' }}
                                                            />
                                                        ))}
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
                    <ProjectModal projectList={selectedProject} onClose={() => setSelectedProject(null)} />
                    <MilestoneModal milestone={selectedMilestone} onClose={() => setSelectedMilestone(null)} />
                    <BudgetModal budget={selectedBudget} onClose={() => setSelectedBudget(null)} />
                    <BoqModal boqList={selectedBoq} onClose={() => setSelectedBoq(null)} />
                    <ContractorModal contractor={selectedContractor} onClose={() => setSelectedContractor(null)} />
                    <ReportModal report={selectedReport} onClose={() => setSelectedReport(null)} />
                </div>
            </div>
        </div>
    );
};

export default ManagerDashboard;