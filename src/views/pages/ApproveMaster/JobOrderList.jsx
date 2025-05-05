import React, { useState, useEffect, useRef } from 'react';
import Breadcrumbs from '../../../components/Breadcrumbs';
import SearchBox from '../../../components/SearchBox';
import 'bootstrap/dist/css/bootstrap.min.css';

const JobOrderList = () => {
  const [data, setData] = useState([
    {
      key: '1',
      projectName: 'Project Alpha',
      boq: 'BOQ-001',
      jobOrder: 'JO-001',
      contractorName: 'ABC Contractors',
      workDescription: 'Foundation Work',
      manpowerRequirement: '20 Workers',
      startDate: '2025-05-01',
      completionDate: '2025-06-01',
      paymentTerms: '30% Advance, 70% on Completion',
      remarks: 'On Schedule',
    },
    {
      key: '2',
      projectName: 'Project Beta',
      boq: 'BOQ-002',
      jobOrder: 'JO-002',
      contractorName: 'XYZ Builders',
      workDescription: 'Structural Framing',
      manpowerRequirement: '15 Workers',
      startDate: '2025-05-10',
      completionDate: '2025-07-10',
      paymentTerms: '50% Advance, 50% on Completion',
      remarks: 'Awaiting Materials',
    },
    {
      key: '3',
      projectName: 'Project Gamma',
      boq: 'BOQ-003',
      jobOrder: 'JO-003',
      contractorName: 'Local Works',
      workDescription: 'Interior Finishing',
      manpowerRequirement: '10 Workers',
      startDate: '2025-05-15',
      completionDate: '2025-06-15',
      paymentTerms: 'Monthly Progress Payments',
      remarks: 'Minor Delays',
    },
  ]);
  const [filteredData, setFilteredData] = useState(null);
  const [filterProjectName, setFilterProjectName] = useState('');
  const [filterContractorName, setFilterContractorName] = useState('');
  const [filterDateRange, setFilterDateRange] = useState([null, null]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

  // Reference for Bootstrap filter modal
  const filterModalRef = useRef(null);

  // Initialize Bootstrap modal
  useEffect(() => {
    let mounted = true;

    import('bootstrap/dist/js/bootstrap.bundle.min.js')
      .then((bootstrap) => {
        if (mounted) {
          const filterModalElement = document.getElementById('filterModal');
          if (filterModalElement && !filterModalRef.current) {
            filterModalRef.current = new bootstrap.Modal(filterModalElement, {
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
      if (filterModalRef.current) {
        filterModalRef.current.dispose();
        filterModalRef.current = null;
      }
    };
  }, []);

  // Control filter modal visibility
  useEffect(() => {
    if (filterModalRef.current) {
      if (filterProjectName || filterContractorName || filterDateRange[0]) {
        filterModalRef.current.show();
      } else {
        filterModalRef.current.hide();
      }
    } else {
      console.warn('filterModalRef is not initialized');
    }
  }, [filterProjectName, filterContractorName, filterDateRange]);

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    console.log('Applying filters:', { filterProjectName, filterContractorName, filterDateRange }); // Debug log
    const filtered = data.filter((item) => {
      const projectNameMatch = filterProjectName
        ? item.projectName.toLowerCase().includes(filterProjectName.toLowerCase())
        : true;
      const contractorNameMatch = filterContractorName
        ? item.contractorName.toLowerCase().includes(filterContractorName.toLowerCase())
        : true;
      const dateMatch =
        filterDateRange[0] && filterDateRange[1]
          ? new Date(item.startDate) >= new Date(filterDateRange[0]) &&
            new Date(item.startDate) <= new Date(filterDateRange[1])
          : true;
      return projectNameMatch && contractorNameMatch && dateMatch;
    });
    setFilteredData(filtered);
    setFilterProjectName('');
    setFilterContractorName('');
    setFilterDateRange([null, null]);
    if (filterModalRef.current) {
      filterModalRef.current.hide();
    }
  };

  const handleFilterCancel = () => {
    setFilterProjectName('');
    setFilterContractorName('');
    setFilterDateRange([null, null]);
    setFilteredData(null);
    if (filterModalRef.current) {
      filterModalRef.current.hide();
    }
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
      const aValue =
        sortConfig.key === 'startDate' || sortConfig.key === 'completionDate'
          ? new Date(a[sortConfig.key])
          : a[sortConfig.key];
      const bValue =
        sortConfig.key === 'startDate' || sortConfig.key === 'completionDate'
          ? new Date(b[sortConfig.key])
          : b[sortConfig.key];
      if (typeof aValue === 'string') {
        return sortConfig.direction === 'asc' ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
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
        <Breadcrumbs
          maintitle="Job Order List"
          title="Dashboard"
          subtitle="Job Order List"
        />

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
                        <th onClick={() => requestSort('boq')}>BOQ</th>
                        <th onClick={() => requestSort('jobOrder')}>Job Order</th>
                        <th onClick={() => requestSort('contractorName')}>Contractor Name</th>
                        <th onClick={() => requestSort('workDescription')}>Work Description</th>
                        <th onClick={() => requestSort('manpowerRequirement')}>Manpower Requirement</th>
                        <th onClick={() => requestSort('startDate')}>Start Date</th>
                        <th onClick={() => requestSort('completionDate')}>Completion Date</th>
                        <th onClick={() => requestSort('paymentTerms')}>Payment Terms</th>
                        <th onClick={() => requestSort('remarks')}>Remarks</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sortedData().map((record, index) => (
                        <tr key={record.key}>
                          <td>{index + 1}</td>
                          <td>{record.projectName}</td>
                          <td>{record.boq}</td>
                          <td>{record.jobOrder}</td>
                          <td>{record.contractorName}</td>
                          <td>{record.workDescription}</td>
                          <td>{record.manpowerRequirement}</td>
                          <td>{record.startDate}</td>
                          <td>{record.completionDate}</td>
                          <td>{record.paymentTerms}</td>
                          <td>{record.remarks}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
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
                  Filter Job Orders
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
                    <label className="form-label">Contractor Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter contractor name"
                      value={filterContractorName}
                      onChange={(e) => setFilterContractorName(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Start Date Range</label>
                    <div className="d-flex">
                      <input
                        type="date"
                        className="form-control"
                        value={filterDateRange[0] || ''}
                        onChange={(e) => setFilterDateRange([e.target.value || null, filterDateRange[1]])}
                      />
                      <input
                        type="date"
                        className="form-control ms-2"
                        value={filterDateRange[1] || ''}
                        onChange={(e) => setFilterDateRange([filterDateRange[0], e.target.value || null])}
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
      </div>
    </div>
  );
};

export default JobOrderList;