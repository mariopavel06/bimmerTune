import truck from "../assets/images/truck.svg";

function FormCardVehicleInfo() {
  return (
    <div className="form-card">
      <div className="form-header">
        <div className="icon-title">
          <img src={truck} alt="Truck icon" />
          <h3>Vehicle Information</h3>
        </div>
        <p>Please fill in the vehicle details below.</p>
      </div>

      <div className="name-email">
        <div className="form-container">
          <label htmlFor="year">Year *</label>
          <input
            type="number"
            id="year"
            name="year"
            placeholder="2020"
            required
          />
        </div>

        <div className="form-container">
          <label htmlFor="model">Make & Model *</label>
          <input
            type="text"
            id="model"
            name="model"
            placeholder="BMW M3"
            required
          />
        </div>
      </div>

      <div className="form-container">
        <label htmlFor="service">Service Required *</label>
        <select id="service" name="service" required>
          <option value="">Select a service</option>
          <option value="stage1">Stage 1 ECU Tune - $599</option>
          <option value="stage2">Stage 2 ECU Tune - $899</option>
          <option value="stage3">Stage 3 Custom Tune - $1,499</option>
          <option value="dyno">Dyno Testing - $150/hr</option>
          <option value="transmission">Transmission Tuning - $499</option>
          <option value="dsg">DSG/DCT Tuning - $599</option>
          <option value="other">Other specify in message</option>
        </select>
      </div>

      <div className="form-container">
        <label htmlFor="modifications">Current Modifications</label>
        <textarea
          id="modifications"
          name="modifications"
          placeholder="List any existing modifications: exhaust, intake, turbo, etc."
          rows="4"
        ></textarea>
      </div>
    </div>
  );
}

export default FormCardVehicleInfo;