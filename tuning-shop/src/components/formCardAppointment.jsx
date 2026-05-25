import calendar from "../assets/images/calendar.svg";

function FormCardAppointment() {


  return (
    <div className="form-card">
      <div className="form-header">
        <div className="icon-title">
          <img src={calendar} alt="Calendar icon" />
          <h3>Appointment Details</h3>
        </div>
        <p>Please fill in the details below.</p>
      </div>

      <div className="name-email">
        <div className="form-container">
          <label htmlFor="date">Preferred Date *</label>
          <input type="date" id="date" name="date" required />
        </div>

        <div className="form-container">
          <label htmlFor="time">Preferred Time *</label>
          <select id="time" name="time" required>
            <option value="">Select a time</option>
            <option value="9am">9:00 AM</option>
            <option value="10am">10:00 AM</option>
            <option value="11am">11:00 AM</option>
            <option value="12pm">12:00 PM</option>
            <option value="1pm">1:00 PM</option>
            <option value="2pm">2:00 PM</option>
            <option value="3pm">3:00 PM</option>
            <option value="4pm">4:00 PM</option>
          </select>
        </div>
      </div>

      <div className="form-container">
        <label htmlFor="additional">Additional Message</label>
        <textarea
          id="additional"
          name="additional"
          placeholder="Tell us about your performance goals or any specific requirements..."
          rows="4"
        ></textarea>
      </div>
    </div>
  );
}

export default FormCardAppointment;