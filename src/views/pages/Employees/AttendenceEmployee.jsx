import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Breadcrumbs from "../../../components/Breadcrumbs";
import SearchBox from "../../../components/SearchBox";
import { base_url } from "../../../base_urls";

const AttendanceEmployee = () => {
  const [users, setUsers] = useState([]);
  const [activity, setActivity] = useState([]);
  const [data, setData] = useState([
    { id: 1, Date: "2025-03-11", PunchIn: "10:00 AM", PunchOut: "06:00 PM", Break: "1 hr", Overtime: "2 hrs" },
    { id: 2, Date: "2025-03-12", PunchIn: "09:30 AM", PunchOut: "05:30 PM", Break: "0.5 hr", Overtime: "1 hr" },
    { id: 3, Date: "2025-03-13", PunchIn: "10:15 AM", PunchOut: "07:00 PM", Break: "1 hr", Overtime: "3 hrs" },
  ]);
  const [filteredData, setFilteredData] = useState(null);
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
  const [filterDate, setFilterDate] = useState('');
  const [filterPunchIn, setFilterPunchIn] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });
  const [isPunchedIn, setIsPunchedIn] = useState(false);

  const filterModalRef = useRef(null);

  useEffect(() => {
    import('bootstrap/dist/js/bootstrap.bundle.min.js').then(() => {
      const filterModalElement = document.getElementById('filterModal');
      if (filterModalElement) {
        filterModalRef.current = new window.bootstrap.Modal(filterModalElement, {
          backdrop: 'static',
          keyboard: false,
        });
      }
    });

    return () => {
      if (filterModalRef.current) filterModalRef.current.dispose();
    };
  }, []);

  useEffect(() => {
    if (filterModalRef.current) {
      if (isFilterModalVisible) {
        filterModalRef.current.show();
      } else {
        filterModalRef.current.hide();
      }
    }
  }, [isFilterModalVisible]);

  const handlePunchToggle = () => {
    setIsPunchedIn(!isPunchedIn);
  };

  const showFilterModal = () => {
    setIsFilterModalVisible(true);
  };

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    const filtered = data.filter((item) => {
      const dateMatch = filterDate ? item.Date.toLowerCase().includes(filterDate.toLowerCase()) : true;
      const punchInMatch = filterPunchIn ? item.PunchIn.toLowerCase().includes(filterPunchIn.toLowerCase()) : true;
      return dateMatch && punchInMatch;
    });
    setFilteredData(filtered);
    setIsFilterModalVisible(false);
  };

  const handleFilterCancel = () => {
    setIsFilterModalVisible(false);
  };

  const handleResetFilters = () => {
    setFilterDate('');
    setFilterPunchIn('');
    setFilteredData(null);
    setIsFilterModalVisible(false);
  };

  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const sortedData = () => {
    const sorted = filteredData || data;
    if (!sortConfig.key) return sorted;
    return [...sorted].sort((a, b) => {
      if (sortConfig.key === 'index') {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];
      if (typeof aValue === 'string') {
        return sortConfig.direction === 'asc'
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }
      return sortConfig.direction === 'asc' ? aValue - bValue : bValue - aValue;
    });
  };

  // useEffect(() => {
  //   axios
  //     .get(base_url + "/api/attendenceemployeedatatable.json")
  //     .then((res) => setData(res.data));
  // }, []);

  // useEffect(() => {
  //   axios.get(base_url + "/api/attendenceemployee.json").then((res) => {
  //     const apiData = res.data;
  //     const mappedData = apiData?.map((data) => ({
  //       title: data.title,
  //       value: data.value,
  //       valuespan: data.valuespan,
  //       progressWidth: data.progressWidth,
  //       progressBarColor: data.progressBarColor,
  //     }));
  //     setUsers(mappedData);
  //   });
  // }, []);

  // useEffect(() => {
  //   axios
  //     .get(base_url + "/api/attendenceemployeeactivity.json")
  //     .then((res) => setActivity(res.data));
  // }, []);

  return (
    <>
      <div className="page-wrapper">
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
            .form-control {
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
            maintitle="Attendance"
            title="Dashboard"
            subtitle="Attendance"
          />

          <div className="row">
            <div className="col-md-4">
              <div
                className="card punch-status"
                style={{
                  background: "linear-gradient(135deg, #43C6AC 0%, #191654 100%)",
                  borderRadius: "12px",
                  boxShadow: "0 6px 20px rgba(0, 0, 0, 0.1)",
                  color: "#fff",
                  transition: "transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-5px)";
                  e.currentTarget.style.boxShadow = "0 10px 25px rgba(0, 0, 0, 0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 6px 20px rgba(0, 0, 0, 0.1)";
                }}
              >
                <div className="card-body shadow-lg">
                  <h5 className="card-title">
                    Timesheet <small className="text-light">11 Mar 2023</small>
                  </h5>
                  <div className="punch-det">
                    <h6 className="text-dark">Punch In at</h6>
                    <p className="text-dark fw-bold">Wed, 11th Mar 2025 10.00 AM</p>
                  </div>
                  <div className="punch-info">
                    <div className="punch-hours">
                      <div className="punch-hours border border-dark h-100">
                        <span className="text-success fw-bold">3.45 hrs</span>
                      </div>
                    </div>
                  </div>
                  <div className="punch-btn-section">
                    <button
                      type="button"
                      className={`btn fw-bold punch-btn ${isPunchedIn ? "btn-success" : "btn-danger"}`}
                      onClick={handlePunchToggle}
                    >
                      {isPunchedIn ? "Punch In" : "Punch Out"}
                    </button>
                  </div>
                  <div className="statistics mt-3">
                    <div className="row">
                      <div className="col-md-6 col-6 text-center">
                        <div className="stats-box">
                          <p className="text-dark fw-bold">Break</p>
                          <h6 className="text-dark">1.21 hrs</h6>
                        </div>
                      </div>
                      <div className="col-md-6 col-6 text-center">
                        <div className="stats-box">
                          <p className="text-dark fw-bold">Overtime</p>
                          <h6 className="text-success">3 hrs</h6>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div
                className="card att-statistics"
                style={{
                  background: "linear-gradient(90deg,rgba(8, 185, 255, 1) 0%, rgba(46, 242, 190, 1) 77%)",
                  color: "#fff",
                  borderRadius: "12px",
                  boxShadow: "0 4px 20px rgba(0, 0, 0, 0.2)",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-5px)";
                  e.currentTarget.style.boxShadow = "0 8px 30px rgba(0, 0, 0, 0.3)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.2)";
                }}
              >
                <div className="card-body">
                  <h5 className="card-title">Statistics</h5>
                  <div className="stats-list">
                    <div className="stats-info mb-2">
                      <p className="text-dark">
                        Total Hours Worked <strong>160 hrs</strong>
                      </p>
                      <div className="progress">
                        <div
                          className="progress-bar bg-success"
                          role="progressbar"
                          style={{ width: "80%" }}
                          aria-valuenow={80}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        />
                      </div>
                    </div>

                    <div className="stats-info mb-2">
                      <p className="text-dark">
                        Total Leaves Taken <strong>4 Days</strong>
                      </p>
                      <div className="progress">
                        <div
                          className="progress-bar bg-info"
                          role="progressbar"
                          style={{ width: "20%" }}
                          aria-valuenow={20}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        />
                      </div>
                    </div>

                    <div className="stats-info mb-2">
                      <p className="text-dark">
                        Total Task Completion <strong>92%</strong>
                      </p>
                      <div className="progress">
                        <div
                          className="progress-bar bg-primary"
                          role="progressbar"
                          style={{ width: "92%" }}
                          aria-valuenow={92}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        />
                      </div>
                    </div>

                    <div className="stats-info mb-2">
                      <p className="text-dark">
                        Late/Early Leaves <strong>3 Times</strong>
                      </p>
                      <div className="progress">
                        <div
                          className="progress-bar bg-danger"
                          role="progressbar"
                          style={{ width: "15%" }}
                          aria-valuenow={15}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        />
                      </div>
                    </div>

                    <div className="stats-info mb-2">
                      <p className="text-dark">
                        Goals Achieved <strong>7 / 10</strong>
                      </p>
                      <div className="progress">
                        <div
                          className="progress-bar bg-warning"
                          role="progressbar"
                          style={{ width: "70%" }}
                          aria-valuenow={70}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div
                className="card recent-activity"
                style={{
                  background: "linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)",
                  borderRadius: "12px",
                  transition: "transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out",
                  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-5px)";
                  e.currentTarget.style.boxShadow = "0 8px 16px rgba(0, 0, 0, 0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.1)";
                }}
              >
                <div className="card-body">
                  <h5 className="card-title text-dark fw-bold">Today Activity</h5>
                  <ul className="res-activity-list">
                    {Array.isArray(activity) && activity.length > 0 ? (
                      activity.map((activity, index) => (
                        <li key={index}>
                          <p className="mb-0 text-dark">{activity.title}</p>
                          <p className="res-activity-time text-dark">
                            <i className="fa-regular fa-clock"></i> {activity.time}
                          </p>
                        </li>
                      ))
                    ) : (
                      <p className="text-dark">No activities available.</p>
                    )}
                  </ul>
                </div>
              </div>
            </div>

            <div className="row mb-3">
              <div className="col-md-12 d-flex justify-content-between align-items-center">
                <SearchBox />
                <button className="filter-btn" data-bs-toggle="modal" data-bs-target="#filterModal">
                  <i className="fa fa-filter mr-1" /> Filter
                </button>
              </div>
            </div>

            <div className="row">
              <div className="col-lg-12">
                <div className="table-responsive rounded">
                  <div className="table-scroll-container">
                    <table className="table table-striped">
                      <thead>
                        <tr>
                          <th onClick={() => requestSort('id')}>#</th>
                          <th onClick={() => requestSort('Date')}>Date</th>
                          <th onClick={() => requestSort('PunchIn')}>Punch In</th>
                          <th onClick={() => requestSort('PunchOut')}>Punch Out</th>
                          <th onClick={() => requestSort('Break')}>Break</th>
                          <th onClick={() => requestSort('Overtime')}>Overtime</th>
                        </tr>
                      </thead>
                      <tbody>
                        {sortedData().map((record) => (
                          <tr key={record.id}>
                            <td>{record.id}</td>
                            <td><strong>{record.Date}</strong></td>
                            <td><strong>{record.PunchIn}</strong></td>
                            <td><strong>{record.PunchOut}</strong></td>
                            <td><strong>{record.Break}</strong></td>
                            <td><strong>{record.Overtime}</strong></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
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
                      Filter Attendance
                    </h5>
                    <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                  </div>
                  <div className="modal-body">
                    <form onSubmit={handleFilterSubmit}>
                      <div className="form-group">
                        <label className="form-label">Date</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter date (YYYY-MM-DD)"
                          value={filterDate}
                          onChange={(e) => setFilterDate(e.target.value)}
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Punch In Time</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter punch in time"
                          value={filterPunchIn}
                          onChange={(e) => setFilterPunchIn(e.target.value)}
                        />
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
          </div>
        </div>
        </div>
      </>
    );
};

export default AttendanceEmployee;