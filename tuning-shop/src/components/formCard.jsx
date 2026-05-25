import person from "../assets/images/person.svg";

function FormCardPersonalInfo() {
  return (
    <div className="form-card">
      <div className="form-header">
        <div className="icon-title">
          <img src={person} alt="Person icon" />
          <h3>Personal Information</h3>
        </div>
        <p>Please fill in your details below.</p>
      </div>

      <div className="name-email">
        <div className="form-container">
          <label htmlFor="name">Full Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Enter your full name"
            required
          />
        </div>

        <div className="form-container">
          <label htmlFor="email">Email Address *</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="example@gmail.com"
            required
          />
        </div>
      </div>

      <div className="form-container">
        <label htmlFor="phone">Phone Number *</label>
        <input
          type="tel"
          id="phone"
          name="phone"
          placeholder="0732 546 088"
          required
        />
      </div>
    </div>
  );
}

export default FormCardPersonalInfo;