import axios from "axios";
import React, { useEffect, useState } from "react";
import DatePicker from "react-datepicker";

export const AddHoliday = ({ refreshHolidays, selectedHoliday, setSelectedHoliday }) => {
  const [selectedDate1, setSelectedDate1] = useState(null);
  const [holidayName, setHolidayName] = useState("");
  const [holidayDate, setHolidayDate] = useState(new Date());

  useEffect(() => {
    // If a holiday is selected, pre-fill the form for editing
    if (selectedHoliday) {
      setHolidayName(selectedHoliday.Title);
      setHolidayDate(new Date(selectedHoliday.HolidayDate));
    }
  }, [selectedHoliday]);

  const handleDateChange1 = (date) => {
    setSelectedDate1(date);
  };
  const handleDateChange = (date) => {
    setHolidayDate(date);
  };

  const handleHolidayNameChange = (e) => {
    setHolidayName(e.target.value);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        `${process.env.VITE_API_URL}/employees/holiday/`,
        {
          holiday_name: holidayName,
          holiday_date: holidayDate.toISOString().split("T")[0], // Format date as YYYY-MM-DD
        }
      );
      if (response?.data) {
        // Reset input fields
        setHolidayName("");
        setHolidayDate(new Date());
        refreshHolidays();
      }
    } catch (error) {
      console.log(error);
    }
  };
  const handleEdit = async (e) => {
    e.preventDefault();
    try {
      // Send a PUT request to update the existing holiday
      await axios.put(
        `${process.env.VITE_API_URL}/employees/holiday/${selectedHoliday.id}/`,
        {
          holiday_name: holidayName,
          holiday_date: holidayDate.toISOString().split("T")[0], // Format date as YYYY-MM-DD
        }
      );

      // Reset form and state
      setSelectedHoliday(null);
      setHolidayName("");
      setHolidayDate(new Date());
      refreshHolidays();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <div className="modal custom-modal fade" id="add_holiday" role="dialog">
        <div className="modal-dialog modal-dialog-centered" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Add Holiday</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>
            <div className="modal-body">
              <div>
                <div className="input-block mb-3">
                  <label className="col-form-label">
                    Holiday Name <span className="text-danger">*</span>
                  </label>
                  <input className="form-control" type="text"   value={holidayName}
                    onChange={handleHolidayNameChange}/>
                </div>
                <div className="input-block mb-3">
                  <label className="col-form-label">
                    Holiday Date <span className="text-danger">*</span>
                  </label>
                  <div className="cal-icon">
                    <DatePicker
                      selected={holidayDate}
                      onChange={handleDateChange}
                      className="form-control datetimepicker"
                      type="date"
                      dateFormat="dd-MM-yyyy"
                    />
                  </div>
                </div>
                <div className="submit-section">
                  <button
                    className="btn btn-primary submit-btn"
                    data-bs-dismiss="modal"
                    aria-label="Close"
                    onClick={handleSubmit}
                  >
                    Submit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="modal custom-modal fade" id="edit_holiday" role="dialog">
        <div className="modal-dialog modal-dialog-centered" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Edit Holiday</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
                onClick={() => setSelectedHoliday(null)} // Reset on close
              ></button>
            </div>
            <div className="modal-body">
              <form onSubmit={handleEdit}>
                <div className="input-block mb-3">
                  <label className="col-form-label">
                    Holiday Name <span className="text-danger">*</span>
                  </label>
                  <input
                    className="form-control"
                    type="text"
                    value={holidayName}
                    onChange={handleHolidayNameChange}
                  />
                </div>
                <div className="input-block mb-3">
                  <label className="col-form-label">
                    Holiday Date <span className="text-danger">*</span>
                  </label>
                  <div className="cal-icon">
                    <DatePicker
                      selected={holidayDate}
                      onChange={handleDateChange}
                      className="form-control datetimepicker"
                      dateFormat="dd-MM-yyyy"
                    />
                  </div>
                </div>
                <div className="submit-section">
                  <button
                    className="btn btn-primary submit-btn"
                    type="submit"
                    data-bs-dismiss="modal"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
