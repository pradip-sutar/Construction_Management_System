import { useState } from 'react';
import {
  FaBars,
  FaBell,
  FaSync,
  FaFilter,
  FaBuilding,
  FaBriefcase,
  FaUsers,
  FaChartPie,
  FaChartBar,
  FaExclamationTriangle,
  FaCheck,
  FaFileExport,
  FaCog,
  FaQuestionCircle,
  FaCamera,
  FaTasks
} from 'react-icons/fa';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Pie, Bar } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const AdminDashboard = () => {
  // State for interactivity
  const [companyFilter, setCompanyFilter] = useState('All');
  const [projectFilter, setProjectFilter] = useState('All');
  const [boqFilter, setBoqFilter] = useState('All');
  const [deadlineFilter, setDeadlineFilter] = useState('All');
  const [selectedEntity, setSelectedEntity] = useState(null);
  const [selectedEmployees, setSelectedEmployees] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedProgress, setSelectedProgress] = useState(null);
  const [selectedFinancial, setSelectedFinancial] = useState(null);
  const [selectedBoq, setSelectedBoq] = useState(null);
  const [selectedDeadline, setSelectedDeadline] = useState(null);
  const [selectedUpdate, setSelectedUpdate] = useState(null);
  const [alerts, setAlerts] = useState([
    { id: 1, type: 'Low Stock', message: 'Cement stock below threshold', priority: 'critical', time: '2 hours ago' },
    { id: 2, type: 'Overdue Payment', message: 'Payment to ABC Materials overdue', priority: 'medium', time: '1 day ago' },
    { id: 3, type: 'Task Update', message: 'Project Alpha milestone overdue', priority: 'critical', time: '3 days ago' }
  ]);
  const [lastUpdated, setLastUpdated] = useState(new Date().toLocaleString());

  // Mock data
  const entities = {
    companies: [
      { name: 'Alpha Corp', departments: 5, designations: 20 },
      { name: 'Beta Inc', departments: 3, designations: 15 },
      { name: 'Gamma Ltd', departments: 4, designations: 18 }
    ],
    totalCompanies: 3,
    totalDepartments: 12,
    totalDesignations: 53
  };

  const employees = {
    active: 150,
    inactive: 20,
    details: [
      { id: 'E001', name: 'John Doe', status: 'Active' },
      { id: 'E002', name: 'Jane Smith', status: 'Inactive' },
      { id: 'E003', name: 'Mike Johnson', status: 'Active' }
    ]
  };

  const projects = [
    { id: 'P001', name: 'Project Alpha', status: 'Active', completion: 60 },
    { id: 'P002', name: 'Project Beta', status: 'Delayed', completion: 40 },
    { id: 'P003', name: 'Project Gamma', status: 'Completed', completion: 100 }
  ];

  const financials = [
    { project: 'Project Alpha', budget: 100000, actual: 95000 },
    { project: 'Project Beta', budget: 120000, actual: 130000 },
    { project: 'Project Gamma', budget: 80000, actual: 78000 }
  ];

  const boqs = [
    { project: 'Project Alpha', status: 'Completed' },
    { project: 'Project Beta', status: 'In Progress' },
    { project: 'Project Gamma', status: 'Completed' }
  ];

  const deadlines = [
    { date: '2025-05-07', milestone: 'Foundation Completion', project: 'Project Alpha', status: 'upcoming' },
    { date: '2025-05-05', milestone: 'Framing Start', project: 'Project Beta', status: 'overdue' },
    { date: '2025-05-10', milestone: 'Roofing Completion', project: 'Project Gamma', status: 'completed' }
  ];

  const siteUpdates = [
    {
      date: '2025-05-05',
      project: 'Project Alpha',
      description: 'Completed foundation pouring, 20 masons on site',
      photos: ['https://via.placeholder.com/100']
    },
    {
      date: '2025-05-04',
      project: 'Project Beta',
      description: 'Started framing, 15 workers on site',
      photos: ['https://via.placeholder.com/100']
    }
  ];

  // Interactivity functions
  const filteredCompanies = entities.companies.filter(c => companyFilter === 'All' || c.name === companyFilter);
  const filteredProjects = projects.filter(p => projectFilter === 'All' || p.name === projectFilter);
  const filteredBoqs = boqs.filter(b => boqFilter === 'All' || b.project === boqFilter);
  const filteredDeadlines = deadlines.filter(d => deadlineFilter === 'All' || d.project === deadlineFilter);

  const resolveAlert = (id) => {
    setAlerts(alerts.map(alert => alert.id === id ? { ...alert, priority: 'resolved' } : alert));
  };

  // Chart data
  const employeePieData = {
    labels: ['Active', 'Inactive'],
    datasets: [{
      data: [employees.active, employees.inactive],
      backgroundColor: ['#28a745', '#dc3545']
    }]
  };

  const projectPieData = {
    labels: ['Active', 'Pending', 'Completed', 'Delayed'],
    datasets: [{
      data: [
        filteredProjects.filter(p => p.status === 'Active').length,
        filteredProjects.filter(p => p.status === 'Pending').length,
        filteredProjects.filter(p => p.status === 'Completed').length,
        filteredProjects.filter(p => p.status === 'Delayed').length
      ],
      backgroundColor: ['#007bff', '#ffc107', '#28a745', '#dc3545']
    }]
  };

  const progressBarData = {
    labels: filteredProjects.map(p => p.name),
    datasets: [{
      label: 'Completion %',
      data: filteredProjects.map(p => p.completion),
      backgroundColor: filteredProjects.map(p => p.status === 'Completed' ? '#28a745' : p.status === 'Delayed' ? '#dc3545' : '#007bff')
    }]
  };

  const financialChartData = {
    labels: financials.map(f => f.project),
    datasets: [
      {
        type: 'bar',
        label: 'Budget ($)',
        data: financials.map(f => f.budget),
        backgroundColor: '#007bff'
      },
      {
        type: 'bar',
        label: 'Actual ($)',
        data: financials.map(f => f.actual),
        backgroundColor: '#6c757d'
      },
      {
        type: 'line',
        label: 'Variance ($)',
        data: financials.map(f => f.actual - f.budget),
        borderColor: '#dc3545',
        fill: false
      }
    ]
  };

  const boqPieData = {
    labels: ['Completed', 'In Progress'],
    datasets: [{
      data: [
        filteredBoqs.filter(b => b.status === 'Completed').length,
        filteredBoqs.filter(b => b.status === 'In Progress').length
      ],
      backgroundColor: ['#28a745', '#ffc107']
    }]
  };

  // Modals
  const EntityModal = ({ entityType, data, onClose }) => {
    if (!data) return null;
    return (
      <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">{entityType} Details</h5>
              <button type="button" className="btn-close" onClick={onClose} aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      {entityType === 'Companies' && <><th>Name</th><th>Departments</th><th>Designations</th></>}
                      {entityType === 'Departments' && <><th>Company</th><th>Department Count</th></>}
                      {entityType === 'Designations' && <><th>Company</th><th>Designation Count</th></>}
                    </tr>
                  </thead>
                  <tbody>
                    {entityType === 'Companies' && data.map((c, idx) => (
                      <tr key={idx}>
                        <td>{c.name}</td>
                        <td>{c.departments}</td>
                        <td>{c.designations}</td>
                      </tr>
                    ))}
                    {entityType === 'Departments' && data.map((c, idx) => (
                      <tr key={idx}>
                        <td>{c.name}</td>
                        <td>{c.departments}</td>
                      </tr>
                    ))}
                    {entityType === 'Designations' && data.map((c, idx) => (
                      <tr key={idx}>
                        <td>{c.name}</td>
                        <td>{c.designations}</td>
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

  const EmployeeModal = ({ employees, onClose }) => {
    if (!employees) return null;
    return (
      <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Employee List</h5>
              <button type="button" className="btn-close" onClick={onClose} aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {employees.details.map((e, idx) => (
                      <tr key={idx}>
                        <td>{e.id}</td>
                        <td>{e.name}</td>
                        <td>
                          <span className={`badge ${e.status === 'Active' ? 'bg-success' : 'bg-danger'}`}>
                            {e.status}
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

  const ProjectModal = ({ project, onClose }) => {
    if (!project) return null;
    return (
      <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">{project.name} Details</h5>
              <button type="button" className="btn-close" onClick={onClose} aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <p><strong>ID:</strong> {project.id}</p>
              <p><strong>Status:</strong> {project.status}</p>
              <p><strong>Completion:</strong> {project.completion}%</p>
              <p><strong>Milestones:</strong> Foundation, Framing, Roofing (simulated)</p>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>Close</button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const ProgressModal = ({ project, onClose }) => {
    if (!project) return null;
    return (
      <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">{project.name} Progress</h5>
              <button type="button" className="btn-close" onClick={onClose} aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <p><strong>Completion:</strong> {project.completion}%</p>
              <p><strong>Work Segments:</strong> Foundation (80%), Framing (50%), Roofing (20%) (simulated)</p>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClose={onClose}>Close</button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const FinancialModal = ({ financial, onClose }) => {
    if (!financial) return null;
    return (
      <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">{financial.project} Financial Report</h5>
              <button type="button" className="btn-close" onClick={onClose} aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <p><strong>Budget:</strong> ${financial.budget.toLocaleString()}</p>
              <p><strong>Actual:</strong> ${financial.actual.toLocaleString()}</p>
              <p><strong>Variance:</strong> ${(financial.actual - financial.budget).toLocaleString()}</p>
              <p><strong>Breakdown:</strong> Materials ($50,000), Manpower ($30,000) (simulated)</p>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>Close</button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const BoqModal = ({ boqs, onClose }) => {
    if (!boqs) return null;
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
                    {boqs.map((b, idx) => (
                      <tr key={idx}>
                        <td>{b.project}</td>
                        <td>
                          <span className={`badge ${b.status === 'Completed' ? 'bg-success' : 'bg-warning'}`}>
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

  const DeadlineModal = ({ deadline, onClose }) => {
    if (!deadline) return null;
    return (
      <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">{deadline.milestone} Details</h5>
              <button type="button" className="btn-close" onClick={onClose} aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <p><strong>Date:</strong> {deadline.date}</p>
              <p><strong>Project:</strong> {deadline.project}</p>
              <p><strong>Status:</strong> {deadline.status}</p>
              <p><strong>Team:</strong> Site Incharge, Contractors (simulated)</p>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>Close</button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const UpdateModal = ({ update, onClose }) => {
    if (!update) return null;
    return (
      <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Site Update - {update.project}</h5>
              <button type="button" className="btn-close" onClick={onClose} aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <p><strong>Date:</strong> {update.date}</p>
              <p><strong>Description:</strong> {update.description}</p>
              <div className="d-flex gap-2">
                {update.photos.map((photo, idx) => (
                  <img
                    key={idx}
                    src={photo}
                    alt="Site update"
                    className="img-fluid rounded"
                    style={{ width: '100px', cursor: 'pointer' }}
                    onClick={() => alert('Enlarge photo')}
                  />
                ))}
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

  return (
    <div className='page-wrapper'>
      <div className='container-fluid'>
        <div className="d-flex min-vh-100" style={{ backgroundColor: '#F5F5F5' }}>

          {/* Main Content */}
          <div className="flex-grow-1">
            {/* Top Bar */}
            <div className="bg-white border-bottom shadow-sm p-3 d-flex justify-content-between align-items-center">
              <div className="d-flex align-items-center">
                <FaBars className="me-3 d-lg-none" style={{ cursor: 'pointer', color: '#007bff' }} />
                <h4 className="mb-0" style={{ color: '#007bff' }}>Super Admin Dashboard</h4>
              </div>
              <div className="d-flex align-items-center">
                <button
                  className="btn btn-outline-secondary me-2"
                  onClick={() => alert('Simulate widget customization')}
                >
                  <FaCog className="me-1" /> Customize Widgets
                </button>
                <button
                  className="btn btn-primary me-2"
                  style={{ backgroundColor: '#007bff', borderColor: '#007bff' }}
                  onClick={() => setLastUpdated(new Date().toLocaleString())}
                >
                  <FaSync className="me-1" /> Refresh
                </button>
                <div className="position-relative">
                  <FaBell className="text-primary" style={{ cursor: 'pointer' }} />
                  <span className="badge bg-danger position-absolute top-0 start-100 translate-middle">
                    {alerts.filter(a => a.priority !== 'resolved').length}
                  </span>
                </div>
              </div>
            </div>

            {/* Main Grid */}
            <div className="container-fluid p-4">
              {/* Top Row */}
              <div className="row g-4 mb-4">
                {/* Total Companies, Departments, Designations */}
                <div className="col-lg-4 col-md-6">
                  <div className="card shadow-sm" style={{ borderRadius: '0.5rem' }}>
                    <div className="card-header d-flex justify-content-between align-items-center" style={{ backgroundColor: '#007bff', color: '#FFFFFF' }}>
                      <h5 className="card-title mb-0">Organization Overview</h5>
                      <select
                        className="form-select w-auto"
                        value={companyFilter}
                        onChange={(e) => setCompanyFilter(e.target.value)}
                      >
                        <option value="All">All</option>
                        <option value="Alpha Corp">Alpha Corp</option>
                        <option value="Beta Inc">Beta Inc</option>
                        <option value="Gamma Ltd">Gamma Ltd</option>
                      </select>
                    </div>
                    <div className="card-body">
                      <div className="row text-center">
                        <div
                          className="col-4"
                          style={{ cursor: 'pointer' }}
                          onClick={() => setSelectedEntity({ type: 'Companies', data: filteredCompanies })}
                        >
                          <FaBuilding size={30} className="text-primary mb-2" />
                          <h3 style={{ fontWeight: 'bold' }}>{entities.totalCompanies}</h3>
                          <p>Companies</p>
                        </div>
                        <div
                          className="col-4"
                          style={{ cursor: 'pointer' }}
                          onClick={() => setSelectedEntity({ type: 'Departments', data: filteredCompanies })}
                        >
                          <FaBriefcase size={30} className="text-primary mb-2" />
                          <h3 style={{ fontWeight: 'bold' }}>{entities.totalDepartments}</h3>
                          <p>Departments</p>
                        </div>
                        <div
                          className="col-4"
                          style={{ cursor: 'pointer' }}
                          onClick={() => setSelectedEntity({ type: 'Designations', data: filteredCompanies })}
                        >
                          <FaUsers size={30} className="text-primary mb-2" />
                          <h3 style={{ fontWeight: 'bold' }}>{entities.totalDesignations}</h3>
                          <p>Designations</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Total Employees */}
                <div className="col-lg-4 col-md-6">
                  <div className="card shadow-sm" style={{ borderRadius: '0.5rem' }}>
                    <div className="card-header" style={{ backgroundColor: '#007bff', color: '#FFFFFF' }}>
                      <h5 className="card-title mb-0">Total Employees</h5>
                    </div>
                    <div className="card-body">
                      <div style={{ height: '200px' }}>
                        <Pie
                          data={employeePieData}
                          options={{
                            onClick: () => setSelectedEmployees(employees)
                          }}
                        />
                      </div>
                      <div className="text-center">
                        <p>Active: {employees.active}</p>
                        <p>Inactive: {employees.inactive}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Active Projects & Status */}
                <div className="col-lg-4 col-md-6">
                  <div className="card shadow-sm" style={{ borderRadius: '0.5rem' }}>
                    <div className="card-header d-flex justify-content-between align-items-center" style={{ backgroundColor: '#007bff', color: '#FFFFFF' }}>
                      <h5 className="card-title mb-0">Active Projects</h5>
                      <select
                        className="form-select w-auto"
                        value={projectFilter}
                        onChange={(e) => setProjectFilter(e.target.value)}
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
                          data={projectPieData}
                          options={{
                            onClick: (event, elements) => {
                              if (elements.length > 0) {
                                const index = elements[0].index;
                                const status = projectPieData.labels[index];
                                const project = filteredProjects.find(p => p.status === status);
                                setSelectedProject(project);
                              }
                            }
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Middle Row */}
              <div className="row g-4 mb-4">
                {/* Project Progress */}
                <div className="col-lg-4 col-md-6">
                  <div className="card shadow-sm" style={{ borderRadius: '0.5rem' }}>
                    <div className="card-header" style={{ backgroundColor: '#007bff', color: '#FFFFFF' }}>
                      <h5 className="card-title mb-0">Project Progress</h5>
                    </div>
                    <div className="card-body">
                      <div style={{ height: '250px' }}>
                        <Bar
                          data={progressBarData}
                          options={{
                            plugins: {
                              tooltip: {
                                callbacks: {
                                  label: (context) => {
                                    const project = filteredProjects[context.dataIndex];
                                    return `${project.name}: ${project.completion}% (Milestones: Foundation, Framing)`;
                                  }
                                }
                              }
                            },
                            onClick: (event, elements) => {
                              if (elements.length > 0) {
                                const index = elements[0].index;
                                setSelectedProgress(filteredProjects[index]);
                              }
                            }
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Financial Summary */}
                <div className="col-lg-4 col-md-6">
                  <div className="card shadow-sm" style={{ borderRadius: '0.5rem' }}>
                    <div className="card-header" style={{ backgroundColor: '#007bff', color: '#FFFFFF' }}>
                      <h5 className="card-title mb-0">Financial Summary</h5>
                    </div>
                    <div className="card-body">
                      <div style={{ height: '250px' }}>
                        <Bar
                          data={financialChartData}
                          options={{
                            plugins: {
                              tooltip: {
                                callbacks: {
                                  label: (context) => {
                                    const value = context.raw;
                                    const label = context.dataset.label;
                                    return `${label}: $${value.toLocaleString()}`;
                                  }
                                }
                              }
                            },
                            onClick: (event, elements) => {
                              if (elements.length > 0) {
                                const index = elements[0].index;
                                setSelectedFinancial(financials[index]);
                              }
                            }
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* BOQ Status */}
                <div className="col-lg-4 col-md-6">
                  <div className="card shadow-sm" style={{ borderRadius: '0.5rem' }}>
                    <div className="card-header d-flex justify-content-between align-items-center" style={{ backgroundColor: '#007bff', color: '#FFFFFF' }}>
                      <h5 className="card-title mb-0">BOQ Status</h5>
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
                          data={boqPieData}
                          options={{
                            onClick: () => setSelectedBoq(filteredBoqs)
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Row */}
              <div className="row g-4">
                {/* Upcoming Deadlines */}
                <div className="col-lg-6 col-md-12">
                  <div className="card shadow-sm" style={{ borderRadius: '0.5rem' }}>
                    <div className="card-header d-flex justify-content-between align-items-center" style={{ backgroundColor: '#007bff', color: '#FFFFFF' }}>
                      <h5 className="card-title mb-0">Upcoming Deadlines</h5>
                      <select
                        className="form-select w-auto"
                        value={deadlineFilter}
                        onChange={(e) => setDeadlineFilter(e.target.value)}
                      >
                        <option value="All">All</option>
                        <option value="Project Alpha">Project Alpha</option>
                        <option value="Project Beta">Project Beta</option>
                        <option value="Project Gamma">Project Gamma</option>
                      </select>
                    </div>
                    <div className="card-body" style={{ maxHeight: '300px', overflowY: 'auto' }}>
                      {filteredDeadlines.map((deadline, idx) => (
                        <div
                          key={idx}
                          className={`mb-3 p-3 rounded border-start border-4 ${deadline.status === 'overdue' ? 'bg-danger bg-opacity-10 border-danger' :
                              deadline.status === 'completed' ? 'bg-success bg-opacity-10 border-success' :
                                'bg-warning bg-opacity-10 border-warning'
                            }`}
                          style={{ cursor: 'pointer' }}
                          onClick={() => setSelectedDeadline(deadline)}
                        >
                          <div className="d-flex justify-content-between">
                            <span className="fw-medium">{deadline.milestone}</span>
                            <span className={`badge ${deadline.status === 'overdue' ? 'bg-danger' :
                                deadline.status === 'completed' ? 'bg-success' :
                                  'bg-warning'
                              }`}>
                              {deadline.status}
                            </span>
                          </div>
                          <div className="small text-muted mt-1">
                            <p>Project: {deadline.project}</p>
                            <p>Date: {deadline.date}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Latest Site Updates */}
                <div className="col-lg-6 col-md-12">
                  <div className="card shadow-sm" style={{ borderRadius: '0.5rem' }}>
                    <div className="card-header" style={{ backgroundColor: '#007bff', color: '#FFFFFF' }}>
                      <h5 className="card-title mb-0">Latest Site Updates</h5>
                    </div>
                    <div className="card-body" style={{ maxHeight: '300px', overflowY: 'auto' }}>
                      {siteUpdates.map((update, idx) => (
                        <div
                          key={idx}
                          className="mb-3 p-3 bg-light rounded"
                          style={{ cursor: 'pointer' }}
                          onClick={() => setSelectedUpdate(update)}
                        >
                          <div className="d-flex justify-content-between">
                            <span className="fw-medium">{update.project}</span>
                            <span className="small text-muted">{update.date}</span>
                          </div>
                          <div className="small text-muted mt-1">{update.description}</div>
                          <div className="d-flex gap-2 mt-2">
                            {update.photos.map((photo, idx) => (
                              <img
                                key={idx}
                                src={photo}
                                alt="Site update"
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
          <EntityModal
            entityType={selectedEntity?.type}
            data={selectedEntity?.data}
            onClose={() => setSelectedEntity(null)}
          />
          <EmployeeModal employees={selectedEmployees} onClose={() => setSelectedEmployees(null)} />
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
          <ProgressModal project={selectedProgress} onClose={() => setSelectedProgress(null)} />
          <FinancialModal financial={selectedFinancial} onClose={() => setSelectedFinancial(null)} />
          <BoqModal boqs={selectedBoq} onClose={() => setSelectedBoq(null)} />
          <DeadlineModal deadline={selectedDeadline} onClose={() => setSelectedDeadline(null)} />
          <UpdateModal update={selectedUpdate} onClose={() => setSelectedUpdate(null)} />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;