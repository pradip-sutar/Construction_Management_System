import { useState } from "react";
import { Link } from "react-router-dom";
import DeleteModal from "../../../components/modelpopup/DeleteModal";
import Breadcrumbs from "../../../components/Breadcrumbs";
import SearchBox from "../../../components/SearchBox";
import { AddHoliday } from "../../../components/modelpopup/AddHoliday";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Button, Modal } from "react-bootstrap";
import moment from "moment";

const getDayOfWeek = (dateString) => {
  const date = new Date(dateString);
  const options = { weekday: "long" };
  return date.toLocaleDateString(undefined, options);
};

const HolidaysMaster = () => {
  const [holidays, setHolidays] = useState([
    {
      holiday_id: "HOL001",
      holiday_name: "New Year's Day",
      holiday_date: "2025-01-01",
    },
    {
      holiday_id: "HOL002",
      holiday_name: "Independence Day",
      holiday_date: "2025-07-04",
    },
    {
      holiday_id: "HOL003",
      holiday_name: "Christmas Day",
      holiday_date: "2025-12-25",
    },
  ]);
  const [selectedHoliday, setSelectedHoliday] = useState(null);
  const [filteredData, setFilteredData] = useState(null);
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
  const [filterHolidayName, setFilterHolidayName] = useState("");
  const [filterDateRange, setFilterDateRange] = useState([null, null]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

  const showFilterModal = () => {
    setIsFilterModalVisible(true);
  };

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    const filtered = holidays.filter((item) => {
      const nameMatch = filterHolidayName
        ? item.holiday_name.toLowerCase().includes(filterHolidayName.toLowerCase())
        : true;
      const dateMatch = filterDateRange[0] && filterDateRange[1]
        ? moment(item.holiday_date).isBetween(
            moment(filterDateRange[0]),
            moment(filterDateRange[1]),
            "day",
            "[]"
          )
        : true;
      return nameMatch && dateMatch;
    });
    setFilteredData(filtered);
    setIsFilterModalVisible(false);
  };

  const handleFilterCancel = () => {
    setIsFilterModalVisible(false);
  };

  const handleResetFilters = () => {
    setFilterHolidayName("");
    setFilterDateRange([null, null]);
    setFilteredData(null);
    setIsFilterModalVisible(false);
  };

  const requestSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const sortedData = () => {
    const data = filteredData || holidays;
    if (!sortConfig.key) return data;
    return [...data].sort((a, b) => {
      if (sortConfig.key === "index") {
        return sortConfig.direction === "asc" ? 1 : -1;
      }
      const aValue = sortConfig.key === "day" ? getDayOfWeek(a.holiday_date) : a[sortConfig.key];
      const bValue = sortConfig.key === "day" ? getDayOfWeek(b.holiday_date) : b[sortConfig.key];
      if (typeof aValue === "string") {
        return sortConfig.direction === "asc"
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }
      return sortConfig.direction === "asc" ? aValue - bValue : bValue - aValue;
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
          .action-icon {
            font-size: 1rem;
            transition: transform 0.2s ease;
            padding: 6px;
            border-radius: 4px;
          }
          .action-icon:hover {
            transform: scale(1.1);
          }
          .btn-outline-success, .btn-outline-danger, .btn-outline-primary {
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
          .form-control, .form-select {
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
          maintitle="Holidays"
          title="Dashboard"
          subtitle="Holidays"
          modal="#add_holiday"
          name="Add Holiday"
        />

        <div className="row mb-3">
          <div className="d-flex justify-content-between">
            <SearchBox />
            <button
              className="filter-btn"
              data-bs-toggle="modal"
              data-bs-target="#filterModal"
              onClick={showFilterModal}
            >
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
                        <th onClick={() => requestSort("index")}>Sr No</th>
                        <th onClick={() => requestSort("holiday_id")}>ID</th>
                        <th onClick={() => requestSort("holiday_name")}>Title</th>
                        <th onClick={() => requestSort("holiday_date")}>
                          Holiday Date
                        </th>
                        <th onClick={() => requestSort("day")}>Day</th>
                        <th className="action-column">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sortedData().map((holiday, index) => (
                        <tr key={holiday.holiday_id}>
                          <td>{index + 1}</td>
                          <td>{holiday.holiday_id}</td>
                          <td>{holiday.holiday_name}</td>
                          <td>{holiday.holiday_date}</td>
                          <td>{getDayOfWeek(holiday.holiday_date)}</td>
                          <td className="action-column">
                            <div className="d-flex justify-content-center">
                              <Link
                                to="#"
                                className="action-icon text-primary btn btn-sm btn-outline-primary"
                                data-bs-toggle="modal"
                                data-bs-target="#edit_holiday"
                                onClick={() => setSelectedHoliday(holiday)}
                                title="Edit Holiday"
                              >
                                <i className="fa fa-edit" />
                              </Link>
                              <Link
                                to="#"
                                className="action-icon text-danger btn btn-sm btn-outline-danger"
                                data-bs-toggle="modal"
                                data-bs-target="#delete"
                                title="Delete Holiday"
                              >
                                <i className="fa fa-trash" />
                              </Link>
                            </div>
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

        {/* Filter Modal */}
        <Modal
          show={isFilterModalVisible}
          onHide={handleFilterCancel}
          centered
          backdrop="static"
          keyboard={false}
        >
          <Modal.Header closeButton>
            <Modal.Title>Filter Holidays</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <form onSubmit={handleFilterSubmit}>
              <div className="form-group">
                <label className="form-label">Holiday Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter holiday name"
                  value={filterHolidayName}
                  onChange={(e) => setFilterHolidayName(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Holiday Date Range</label>
                <div className="d-flex">
                  <DatePicker
                    selected={filterDateRange[0]}
                    onChange={(date) =>
                      setFilterDateRange([date, filterDateRange[1]])
                    }
                    selectsStart
                    startDate={filterDateRange[0]}
                    endDate={filterDateRange[1]}
                    className="form-control"
                    placeholderText="Start Date"
                    dateFormat="yyyy-MM-dd"
                  />
                  <DatePicker
                    selected={filterDateRange[1]}
                    onChange={(date) =>
                      setFilterDateRange([filterDateRange[0], date])
                    }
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
                <Button
                  variant="secondary"
                  className="me-2"
                  onClick={handleResetFilters}
                >
                  Reset
                </Button>
                <Button
                  variant="light"
                  className="me-2"
                  onClick={handleFilterCancel}
                >
                  Cancel
                </Button>
                <Button type="submit" variant="primary">
                  Apply
                </Button>
              </div>
            </form>
          </Modal.Body>
        </Modal>

        <AddHoliday
          refreshHolidays={() => {}} // Placeholder to maintain compatibility
          selectedHoliday={selectedHoliday}
          setSelectedHoliday={setSelectedHoliday}
        />

        <DeleteModal Name="Delete Holiday" />
      </div>
    </div>
  );
};

export default HolidaysMaster;