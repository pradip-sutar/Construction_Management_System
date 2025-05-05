import { useState } from 'react';
import {
    FaBars,
    FaBell,
    FaCheck,
    FaPaperclip,
    FaEnvelope,
    FaFileExport,
    FaSort,
    FaFilter,
    FaChartPie,
    FaChartBar,
    FaMoneyBillWave,
    FaFileInvoice,
    FaSearch
} from 'react-icons/fa';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Pie, Bar } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const AccountsDashboard = () => {
    // State for interactivity
    const [activeTab, setActiveTab] = useState('Supplier');
    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState({ key: 'amount', direction: 'desc' });
    const [expenseFilter, setExpenseFilter] = useState('All');
    const [cashFlowFilter, setCashFlowFilter] = useState('Month');
    const [selectedInvoice, setSelectedInvoice] = useState(null);
    const [selectedPayment, setSelectedPayment] = useState(null);
    const [notifications, setNotifications] = useState([
        { id: 1, type: 'Payment Approval', message: 'Payment for ABC Materials needs approval', time: '2 hours ago', read: false },
        { id: 2, type: 'Tax Filing', message: 'TDS filing due by 2025-05-15', time: '1 day ago', read: false },
        { id: 3, type: 'Pending Action', message: 'Invoice INV003 awaits approval', time: '3 days ago', read: false }
    ]);

    // Mock data
    const payables = [
        { name: 'ABC Materials', amount: 25000, dueDate: '2025-05-10', project: 'Alpha' },
        { name: 'XYZ Contractors', amount: 18000, dueDate: '2025-05-12', project: 'Beta' },
        { name: 'Safety Plus', amount: 9000, dueDate: '2025-05-15', project: 'Gamma' }
    ];

    const receivables = [
        { client: 'Client A', amount: 30000, dueDate: '2025-05-08', status: 'Invoiced' },
        { client: 'Client B', amount: 15000, dueDate: '2025-05-10', status: 'Pending' },
        { client: 'Client C', amount: 20000, dueDate: '2025-05-05', status: 'Cleared' }
    ];

    const salaryStatus = {
        total: 50,
        paid: 40,
        pending: 10
    };

    const deductions = [
        { type: 'TDS', amount: 12000, status: 'Pending', dueDate: '2025-05-15' },
        { type: 'PF', amount: 8000, status: 'Filed', dueDate: '2025-05-10' },
        { type: 'ESI', amount: 5000, status: 'Pending', dueDate: '2025-05-20' }
    ];

    const expenses = {
        total: 75000,
        projects: [
            { name: 'Project Alpha', amount: 30000 },
            { name: 'Project Beta', amount: 20000 },
            { name: 'Project Gamma', amount: 15000 }
        ],
        office: 10000
    };

    const pendingInvoices = [
        { id: 'INV001', supplier: 'ABC Materials', amount: 10000, dueDate: '2025-05-07', status: 'Pending' },
        { id: 'INV002', supplier: 'XYZ Contractors', amount: 8000, dueDate: '2025-05-09', status: 'Approved' },
        { id: 'INV003', supplier: 'Safety Plus', amount: 6000, dueDate: '2025-05-11', status: 'Pending' }
    ];

    const cashFlow = [
        { month: 'Dec 2024', incoming: 50000, outgoing: 40000, balance: 10000 },
        { month: 'Jan 2025', incoming: 55000, outgoing: 45000, balance: 10000 },
        { month: 'Feb 2025', incoming: 60000, outgoing: 48000, balance: 12000 },
        { month: 'Mar 2025', incoming: 58000, outgoing: 46000, balance: 12000 },
        { month: 'Apr 2025', incoming: 62000, outgoing: 50000, balance: 12000 },
        { month: 'May 2025', incoming: 65000, outgoing: 52000, balance: 13000 }
    ];

    // Interactivity functions
    const sortData = (data, key, direction) => {
        return [...data].sort((a, b) => {
            if (key === 'amount' || key === 'amountDue') {
                return direction === 'asc' ? a[key] - b[key] : b[key] - a[key];
            }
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

    const filteredPayables = payables.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()) && (activeTab === 'Supplier' ? p.name.includes('Materials') : p.name.includes('Contractors')));
    const filteredReceivables = receivables.filter(r => r.client.toLowerCase().includes(searchTerm.toLowerCase()));
    const filteredExpenses = expenseFilter === 'All' ? expenses.projects : expenses.projects.filter(p => p.name === expenseFilter);

    const markNotificationRead = (id) => {
        setNotifications(notifications.map(notif => notif.id === id ? { ...notif, read: true } : notif));
    };

    // Chart data
    const deductionsPieData = {
        labels: deductions.map(d => d.type),
        datasets: [{
            data: deductions.map(d => d.amount),
            backgroundColor: ['#007bff', '#ffc107', '#28a745']
        }]
    };

    const expensesBarData = {
        labels: [...filteredExpenses.map(p => p.name), 'Office'],
        datasets: [
            {
                label: 'Expenses ($)',
                data: [...filteredExpenses.map(p => p.amount), expenseFilter === 'All' ? expenses.office : 0],
                backgroundColor: '#007bff'
            }
        ]
    };

    const cashFlowBarData = {
        labels: cashFlow.map(c => c.month),
        datasets: [
            {
                label: 'Incoming ($)',
                data: cashFlow.map(c => c.incoming),
                backgroundColor: '#28a745'
            },
            {
                label: 'Outgoing ($)',
                data: cashFlow.map(c => c.outgoing),
                backgroundColor: '#dc3545'
            }
        ]
    };

    // Modals
    const InvoiceModal = ({ invoice, onClose }) => {
        if (!invoice) return null;
        return (
            <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">Invoice Details</h5>
                            <button type="button" className="btn-close" onClick={onClose} aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            <p><strong>Invoice No:</strong> {invoice.id}</p>
                            <p><strong>Supplier:</strong> {invoice.supplier}</p>
                            <p><strong>Amount:</strong> ${invoice.amount.toLocaleString()}</p>
                            <p><strong>Due Date:</strong> {invoice.dueDate}</p>
                            <p><strong>Status:</strong> {invoice.status}</p>
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" onClick={onClose}>Close</button>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    const PaymentHistoryModal = ({ payment, onClose }) => {
        if (!payment) return null;
        return (
            <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">Payment History - {payment.name}</h5>
                            <button type="button" className="btn-close" onClick={onClose} aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            <p><strong>Outstanding Amount:</strong> ${payment.amount.toLocaleString()}</p>
                            <p><strong>Due Date:</strong> {payment.dueDate}</p>
                            <p><strong>Project:</strong> {payment.project}</p>
                            <p><strong>History:</strong> Simulated history (e.g., Paid $5000 on 2025-04-01)</p>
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
                                <h4 className="mb-0">Accounts Dashboard</h4>
                            </div>
                            <div className="d-flex align-items-center">
                                <button className="btn btn-primary me-2">
                                    <FaMoneyBillWave className="me-1" /> New Payment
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
                                {/* Payables Summary */}
                                <div className="col-lg-6">
                                    <div className="card shadow-sm">
                                        <div className="card-header d-flex justify-content-between align-items-center">
                                            <h5 className="card-title mb-0">Payables Summary</h5>
                                            <div className="input-group w-auto">
                                                <span className="input-group-text"><FaSearch /></span>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    placeholder="Search payables..."
                                                    value={searchTerm}
                                                    onChange={(e) => setSearchTerm(e.target.value)}
                                                    aria-label="Search payables"
                                                />
                                            </div>
                                        </div>
                                        <div className="card-body">
                                            <ul className="nav nav-tabs mb-3">
                                                <li className="nav-item">
                                                    <button
                                                        className={`nav-link ${activeTab === 'Supplier' ? 'active' : ''}`}
                                                        onClick={() => setActiveTab('Supplier')}
                                                    >
                                                        Supplier
                                                    </button>
                                                </li>
                                                <li className="nav-item">
                                                    <button
                                                        className={`nav-link ${activeTab === 'Contractor' ? 'active' : ''}`}
                                                        onClick={() => setActiveTab('Contractor')}
                                                    >
                                                        Contractor
                                                    </button>
                                                </li>
                                            </ul>
                                            <div className="mb-3">
                                                <p>Total Outstanding: ${filteredPayables.reduce((sum, p) => sum + p.amount, 0).toLocaleString()}</p>
                                            </div>
                                            <div className="table-responsive">
                                                <table className="table table-hover">
                                                    <thead>
                                                        <tr>
                                                            <th onClick={() => handleSort('name')} style={{ cursor: 'pointer' }}>
                                                                Name {sortConfig.key === 'name' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                                                            </th>
                                                            <th onClick={() => handleSort('amount')} style={{ cursor: 'pointer' }}>
                                                                Amount {sortConfig.key === 'amount' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                                                            </th>
                                                            <th onClick={() => handleSort('dueDate')} style={{ cursor: 'pointer' }}>
                                                                Due Date {sortConfig.key === 'dueDate' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                                                            </th>
                                                            <th>Project</th>
                                                            <th>Actions</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {sortData(filteredPayables, sortConfig.key, sortConfig.direction).map((payable, idx) => (
                                                            <tr key={idx}>
                                                                <td>{payable.name}</td>
                                                                <td>${payable.amount.toLocaleString()}</td>
                                                                <td>{payable.dueDate}</td>
                                                                <td>{payable.project}</td>
                                                                <td>
                                                                    <button
                                                                        className="btn btn-success btn-sm me-1"
                                                                        onClick={() => alert(`Marked ${payable.name} as paid`)}
                                                                    >
                                                                        <FaCheck />
                                                                    </button>
                                                                    <button
                                                                        className="btn btn-link text-primary p-0"
                                                                        onClick={() => setSelectedPayment(payable)}
                                                                    >
                                                                        History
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

                                {/* Receivables */}
                                <div className="col-lg-6">
                                    <div className="card shadow-sm">
                                        <div className="card-header">
                                            <h5 className="card-title mb-0">Receivables</h5>
                                        </div>
                                        <div className="card-body">
                                            <div style={{ height: '200px' }} className="mb-3">
                                                <Bar
                                                    data={{
                                                        labels: filteredReceivables.map(r => r.client),
                                                        datasets: [{
                                                            label: 'Amount Due ($)',
                                                            data: filteredReceivables.map(r => r.amount),
                                                            backgroundColor: '#007bff'
                                                        }]
                                                    }}
                                                />
                                            </div>
                                            <div className="table-responsive">
                                                <table className="table table-hover">
                                                    <thead>
                                                        <tr>
                                                            <th>Client</th>
                                                            <th>Amount</th>
                                                            <th>Due Date</th>
                                                            <th>Status</th>
                                                            <th>Actions</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {filteredReceivables.map((receivable, idx) => (
                                                            <tr key={idx}>
                                                                <td>{receivable.client}</td>
                                                                <td>${receivable.amount.toLocaleString()}</td>
                                                                <td>{receivable.dueDate}</td>
                                                                <td>
                                                                    <span className={`badge ${receivable.status === 'Invoiced' ? 'bg-warning' : receivable.status === 'Pending' ? 'bg-danger' : 'bg-success'}`}>
                                                                        {receivable.status}
                                                                    </span>
                                                                </td>
                                                                <td>
                                                                    <button
                                                                        className="btn btn-link text-primary p-0 me-2"
                                                                        onClick={() => setSelectedInvoice(receivable)}
                                                                    >
                                                                        View
                                                                    </button>
                                                                    <button
                                                                        className="btn btn-link text-primary p-0"
                                                                        onClick={() => alert(`Send reminder to ${receivable.client}`)}
                                                                    >
                                                                        <FaEnvelope />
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
                            </div>

                            {/* Middle Row */}
                            <div className="row g-4 mb-4">
                                {/* Salary Payment Status */}
                                <div className="col-lg-4">
                                    <div className="card shadow-sm">
                                        <div className="card-header">
                                            <h5 className="card-title mb-0">Salary Payment Status</h5>
                                        </div>
                                        <div className="card-body text-center">
                                            <p>Total Employees: {salaryStatus.total}</p>
                                            <p>Paid: {salaryStatus.paid} | Pending: {salaryStatus.pending}</p>
                                            <div className="progress mb-3" style={{ height: '20px' }}>
                                                <div
                                                    className="progress-bar bg-success"
                                                    style={{ width: `${(salaryStatus.paid / salaryStatus.total) * 100}%` }}
                                                    aria-valuenow={salaryStatus.paid}
                                                    aria-valuemin="0"
                                                    aria-valuemax={salaryStatus.total}
                                                >
                                                    {(salaryStatus.paid / salaryStatus.total * 100).toFixed(0)}%
                                                </div>
                                            </div>
                                            <div className="d-flex gap-2">
                                                <button
                                                    className="flex-grow-1 btn btn-primary btn-sm"
                                                    onClick={() => alert('View payroll sheet')}
                                                >
                                                    View Payroll
                                                </button>
                                                <button
                                                    className="flex-grow-1 btn btn-success btn-sm"
                                                    onClick={() => alert('Process remaining payroll')}
                                                >
                                                    Process Payroll
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* TDS/PF/ESI Deductions */}
                                <div className="col-lg-4">
                                    <div className="card shadow-sm">
                                        <div className="card-header">
                                            <h5 className="card-title mb-0">TDS/PF/ESI Deductions</h5>
                                        </div>
                                        <div className="card-body">
                                            <div style={{ height: '200px' }} className="mb-3">
                                                <Pie data={deductionsPieData} />
                                            </div>
                                            <div className="table-responsive">
                                                <table className="table table-hover">
                                                    <thead>
                                                        <tr>
                                                            <th>Type</th>
                                                            <th>Amount</th>
                                                            <th>Status</th>
                                                            <th>Due Date</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {deductions.map((deduction, idx) => (
                                                            <tr
                                                                key={idx}
                                                                style={{ cursor: 'pointer' }}
                                                                onClick={() => alert(`Go to compliance filing for ${deduction.type}`)}
                                                            >
                                                                <td>{deduction.type}</td>
                                                                <td>${deduction.amount.toLocaleString()}</td>
                                                                <td>
                                                                    <span className={`badge ${deduction.status === 'Pending' ? 'bg-warning' : 'bg-success'}`}>
                                                                        {deduction.status}
                                                                    </span>
                                                                </td>
                                                                <td>{deduction.dueDate}</td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Expenses */}
                                <div className="col-lg-4">
                                    <div className="card shadow-sm">
                                        <div className="card-header d-flex justify-content-between align-items-center">
                                            <h5 className="card-title mb-0">Expenses</h5>
                                            <select
                                                className="form-select w-auto"
                                                value={expenseFilter}
                                                onChange={(e) => setExpenseFilter(e.target.value)}
                                            >
                                                <option value="All">All Projects</option>
                                                <option value="Project Alpha">Project Alpha</option>
                                                <option value="Project Beta">Project Beta</option>
                                                <option value="Project Gamma">Project Gamma</option>
                                            </select>
                                        </div>
                                        <div className="card-body">
                                            <p>Total YTD: ${expenses.total.toLocaleString()}</p>
                                            <div style={{ height: '200px' }} className="mb-3">
                                                <Bar data={expensesBarData} />
                                            </div>
                                            <button
                                                className="btn btn-outline-secondary w-100"
                                                onClick={() => alert('Export expenses to PDF/Excel')}
                                            >
                                                <FaFileExport className="me-1" /> Export
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Bottom Row */}
                            <div className="row g-4">
                                {/* Pending Invoices */}
                                <div className="col-lg-6">
                                    <div className="card shadow-sm">
                                        <div className="card-header">
                                            <h5 className="card-title mb-0">Pending Invoices</h5>
                                        </div>
                                        <div className="card-body" style={{ maxHeight: '300px', overflowY: 'auto' }}>
                                            {pendingInvoices.map((invoice, idx) => (
                                                <div key={idx} className="mb-3 p-3 bg-primary bg-opacity-10 rounded border-start border-4 border-primary">
                                                    <div className="d-flex justify-content-between">
                                                        <span className="fw-medium">{invoice.id}</span>
                                                        <span className={`badge ${invoice.status === 'Pending' ? 'bg-warning' : invoice.status === 'Approved' ? 'bg-success' : 'bg-danger'}`}>
                                                            {invoice.status}
                                                        </span>
                                                    </div>
                                                    <div className="mt-1 small">
                                                        <p>Supplier: {invoice.supplier}</p>
                                                        <p>Amount: ${invoice.amount.toLocaleString()}</p>
                                                        <p>Due Date: {invoice.dueDate}</p>
                                                    </div>
                                                    <div className="mt-2 d-flex gap-2">
                                                        {invoice.status === 'Pending' && (
                                                            <button
                                                                className="flex-grow-1 btn btn-success btn-sm"
                                                                onClick={() => alert(`Approve ${invoice.id}`)}
                                                            >
                                                                Approve
                                                            </button>
                                                        )}
                                                        <button
                                                            className="flex-grow-1 btn btn-primary btn-sm"
                                                            onClick={() => alert(`Upload payment proof for ${invoice.id}`)}
                                                        >
                                                            <FaPaperclip className="me-1" /> Proof
                                                        </button>
                                                        <button
                                                            className="flex-grow-1 btn btn-warning btn-sm"
                                                            onClick={() => alert(`Send reminder for ${invoice.id}`)}
                                                        >
                                                            <FaEnvelope className="me-1" /> Reminder
                                                        </button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Cash Flow Chart */}
                                <div className="col-lg-6">
                                    <div className="card shadow-sm">
                                        <div className="card-header d-flex justify-content-between align-items-center">
                                            <h5 className="card-title mb-0">Cash Flow</h5>
                                            <select
                                                className="form-select w-auto"
                                                value={cashFlowFilter}
                                                onChange={(e) => setCashFlowFilter(e.target.value)}
                                            >
                                                <option value="Month">Month</option>
                                                <option value="Quarter">Quarter</option>
                                            </select>
                                        </div>
                                        <div className="card-body">
                                            <div style={{ height: '300px' }}>
                                                <Bar
                                                    data={cashFlowBarData}
                                                    options={{
                                                        plugins: {
                                                            tooltip: {
                                                                callbacks: {
                                                                    label: (context) => `${context.dataset.label}: $${context.raw.toLocaleString()}`
                                                                }
                                                            }
                                                        }
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Modals */}
                    <InvoiceModal invoice={selectedInvoice} onClose={() => setSelectedInvoice(null)} />
                    <PaymentHistoryModal payment={selectedPayment} onClose={() => setSelectedPayment(null)} />
                </div>
            </div>
        </div>
    );
};

export default AccountsDashboard;