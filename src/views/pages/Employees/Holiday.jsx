import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Select from "react-select";

const holidaysData = {
  4: {
    1: { name: "Labour Day" },
    9: { name: "Rabindranath Birthday" },
    24: { name: "Labour Day" },
  },
  9: {
    1: { name: "International Coffee Day" },
    4: { name: "World Smile Day" },
    5: { name: "International Teachers Day" },
    9: { name: "Fire Prevention Day" },
    10: { name: "World Mental Health Day" },
    14: { name: "Thanksgiving (Canada)" },
    15: { name: "Hispanic Heritage Month ends" },
    16: { name: "World Food Day" },
    17: { name: "National Pasta Day" },
    25: { name: "International Artist Day" },
    26: { name: "National Pumpkin Day" },
    29: { name: "National Cat Day" },
    31: { name: "Halloween" },
  },
};

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const Holiday = () => {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [hoveredDay, setHoveredDay] = useState(null);

  const years = Array.from({ length: 10 }, (_, i) => ({
    value: today.getFullYear() - 5 + i,
    label: (today.getFullYear() - 5 + i).toString(),
  }));
  const months = monthNames.map((name, index) => ({
    value: index,
    label: name,
  }));

  const getDaysInMonth = (month, year) => new Date(year, month + 1, 0).getDate();
  const getStartDay = (month, year) => new Date(year, month, 1).getDay();

  const handlePrev = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(prev => prev - 1);
    } else {
      setCurrentMonth(prev => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(prev => prev + 1);
    } else {
      setCurrentMonth(prev => prev + 1);
    }
  };

  const handleMonthChange = (option) => {
    setCurrentMonth(option.value);
  };

  const handleYearChange = (option) => {
    setCurrentYear(option.value);
  };

  const renderCalendar = () => {
    const daysInMonth = getDaysInMonth(currentMonth, currentYear);
    const startDay = getStartDay(currentMonth, currentYear);
    const holidays = holidaysData[currentMonth] || {};
    const weeks = [];
    let currentDay = 1;

    for (let week = 0; week < 6; week++) {
      const days = [];
      for (let day = 0; day < 7; day++) {
        const isSunday = day === 0;
        if ((week === 0 && day < startDay) || currentDay > daysInMonth) {
          days.push(<td key={day}></td>);
        } else {
          const holiday = holidays[currentDay];
          const isHovered = hoveredDay === currentDay;
          days.push(
            <td
              key={day}
              className={`p-2 align-top text-wrap rounded shadow-sm position-relative ${isSunday ? "bg-light text-danger" : ""} ${holiday ? "bg-warning bg-opacity-50" : "bg-white"}`}
              style={{
                height: "120px",
                verticalAlign: "top",
                wordBreak: "break-word",
                border: "1px solid #dee2e6",
                transition: "transform 0.2s ease, box-shadow 0.2s ease",
              }}
              onMouseEnter={() => setHoveredDay(currentDay)}
              onMouseLeave={() => setHoveredDay(null)}
            >
              <div className="fw-bold text-primary">{currentDay}</div>
              {holiday && (
                <div className="mt-1 text-dark small position-relative">
                  📌 {holiday.name}
                  {isHovered && (
                    <div
                      className="position-absolute bg-dark text-white p-2 rounded shadow"
                      style={{
                        top: "100%",
                        left: "50%",
                        transform: "translateX(-50%)",
                        zIndex: 10,
                        fontSize: "0.8rem",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {holiday.name}
                    </div>
                  )}
                </div>
              )}
            </td>
          );
          currentDay++;
        }
      }
      weeks.push(<tr key={week}>{days}</tr>);
    }
    return weeks;
  };

  const customStyles = {
    control: (provided) => ({
      ...provided,
      borderRadius: "6px",
      border: "1px solid #ced4da",
      fontSize: "0.95rem",
      transition: "border-color 0.3s ease",
      "&:hover": {
        borderColor: "#007bff",
      },
    }),
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isFocused ? "#ff9b44" : "#fff",
      color: state.isFocused ? "#fff" : "#000",
      "&:hover": {
        backgroundColor: "#ff9b44",
      },
    }),
  };

  return (
    <div className="page-wrapper">
      <div className="content container-fluid">
        <div className="card shadow rounded-4">
          <div className="card-body">
            <style>
              {`
                .calendar-header {
                  display: flex;
                  flex-wrap: wrap;
                  justify-content: space-between;
                  align-items: center;
                  gap: 15px;
                  margin-bottom: 20px;
                }
                .calendar-header .month-year-select {
                  display: flex;
                  gap: 10px;
                  flex-wrap: wrap;
                  min-width: 300px;
                }
                .calendar-header .month-year-select .react-select__control {
                  min-width: 120px;
                }
                .calendar-header .nav-buttons .btn {
                  padding: 8px 20px;
                  font-size: 0.95rem;
                  border-radius: 20px;
                  transition: all 0.3s ease;
                }
                .calendar-header .nav-buttons .btn:hover {
                  transform: translateY(-2px);
                  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
                }
                .table-responsive {
                  border-radius: 10px;
                  overflow: hidden;
                }
                .table {
                  table-layout: fixed;
                  width: 100%;
                  border-collapse: collapse;
                  background-color: #fff;
                }
                .table thead th {
                  background: #007bff;
                  color: #ffffff;
                  font-weight: 600;
                  text-transform: uppercase;
                  font-size: 0.9rem;
                  padding: 12px 16px;
                  border: 1px solid #0056b3;
                }
                .table tbody td:hover {
                  transform: scale(1.02);
                  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
                }
                .card {
                  border: none;
                  border-radius: 15px;
                  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
                  transition: transform 0.3s ease;
                }
                .card:hover {
                  transform: translateY(-5px);
                }
              `}
            </style>

            {/* Header Controls */}
            <div className="calendar-header">
              <div className="nav-buttons">
                <button className="btn btn-outline-primary me-2" onClick={handlePrev}>
                  ← Prev
                </button>
                <button className="btn btn-outline-primary" onClick={handleNext}>
                  Next →
                </button>
              </div>
              <div className="month-year-select">
                <Select 
                  options={months}
                  value={months.find((m) => m.value === currentMonth)}
                  onChange={handleMonthChange}
                  styles={customStyles}
                  placeholder="Select Month"
                />
                <Select
                  options={years}
                  value={years.find((y) => y.value === currentYear)}
                  onChange={handleYearChange}
                  styles={customStyles}
                  placeholder="Select Year"
                />
              </div>
            </div>

            {/* Calendar Table */}
            <div className="table-responsive">
              <table
                className="table table-bordered text-center align-middle mb-0"
                style={{ tableLayout: "fixed", width: "100%", borderCollapse: "collapse" }}
              >
                <thead className="table-primary">
                  <tr>
                    <th>Sun</th><th>Mon</th><th>Tue</th><th>Wed</th><th>Thu</th><th>Fri</th><th>Sat</th>
                  </tr>
                </thead>
                <tbody>{renderCalendar()}</tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Holiday;