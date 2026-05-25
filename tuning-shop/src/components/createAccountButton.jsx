import { FaEnvelope, FaPhone, FaLock } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function CreateAccountButton({ setUser }) {
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch(
        "http://localhost/tuning-api/create-account.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to create account");
      }

      const user = {
        id: result["accountId"],
        firstName: data["firstName"],
        lastName: data["lastName"],
        email: data["email"],
      };

      localStorage.setItem("user", JSON.stringify(user));
      setUser(user);

      navigate("/myaccount");

      e.target.reset();
    } catch (error) {
      console.error("Account creation error:", error);
      alert(error.message);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="create-account-form">
      <div className="form-card">
        <div className="form-header">
          <div className="icon-title">
            <h3>Personal Information</h3>
          </div>
          <p>Please fill in the details below.</p>
        </div>

        <div className="name-email">
          <div className="form-container">
            <label htmlFor="firstName">First Name *</label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              placeholder="Mario"
              required
            />
          </div>

          <div className="form-container">
            <label htmlFor="lastName">Last Name *</label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              placeholder="Pavel"
              required
            />
          </div>
        </div>

        <div className="form-container">
          <label htmlFor="email-address">Email Address *</label>
          <div className="input-icon-wrapper">
            <FaEnvelope className="input-icon" />
            <input
              type="email"
              id="email-address"
              name="email"
              placeholder="you@example.com"
              required
            />
          </div>
        </div>

        <div className="form-container">
          <label htmlFor="phone-nr">Phone Number *</label>
          <div className="input-icon-wrapper">
            <FaPhone className="input-icon" />
            <input
              type="tel"
              id="phone-nr"
              name="phone"
              placeholder="0732 546 088"
              required
            />
          </div>
        </div>
      </div>

      <div className="form-card">
        <div className="form-header">
          <div className="icon-title">
            <h3>Address</h3>
          </div>
          <p>Please fill in the details below.</p>
        </div>

        <div className="form-container">
          <label htmlFor="address">Street Address *</label>
          <input
            type="text"
            id="address"
            name="address"
            placeholder="123 Main Street"
            required
          />
        </div>

        <div className="name-email">
          <div className="form-container">
            <label htmlFor="city">City *</label>
            <input
              type="text"
              id="city"
              name="city"
              placeholder="Bucharest"
              required
            />
          </div>

          <div className="form-container">
            <label htmlFor="state">State *</label>
            <input
              type="text"
              id="state"
              name="state"
              placeholder="Muntenia"
              required
            />
          </div>
        </div>

        <div className="form-container">
          <label htmlFor="zip">ZIP Code *</label>
          <input type="text" id="zip" name="zip" placeholder="90001" required />
        </div>
      </div>

      <div className="form-card">
        <div className="form-header">
          <h3>Vehicle Information</h3>
          <p>Please fill in the details below.</p>
        </div>

        <div className="form-container">
          <label htmlFor="vehicle">Your Vehicles Optional</label>
          <textarea
            id="vehicle"
            name="vehicle"
            placeholder="e.g. 2020 BMW M3, 2018 Subaru WRX STI"
            rows="4"
          ></textarea>
        </div>
      </div>

      <div className="form-card">
        <div className="form-header">
          <h3>Create Password</h3>
          <p>Please fill in the details below.</p>
        </div>

        <div className="form-container">
          <label htmlFor="password">Password *</label>
          <div className="input-icon-wrapper">
            <FaLock className="input-icon" />
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Minimum 8 characters"
              minLength="8"
              required
            />
          </div>
        </div>

        <div className="form-container">
          <label htmlFor="confirmationPassword">Confirm Password *</label>
          <div className="input-icon-wrapper">
            <FaLock className="input-icon" />
            <input
              type="password"
              id="confirmationPassword"
              name="confirmationPassword"
              placeholder="Re-enter your password"
              minLength="8"
              required
            />
          </div>
        </div>
      </div>
      <div className="form-card">
        <div className="form-header">
          <h3>Preferences</h3>
          <p>Please confirm your account preferences below.</p>
        </div>

        <div className="checkbox-container">
          <label className="checkbox-line" htmlFor="terms">
            <input type="checkbox" id="terms" name="terms" required />
            <span>I agree to the Terms Of Service and Privacy Policy</span>
          </label>

          <label className="checkbox-line" htmlFor="promotionalEmails">
            <input
              type="checkbox"
              id="promotionalEmails"
              name="promotionalEmails"
            />
            <span>
              Send me promotional emails about new parts, services, and special
              offers
            </span>
          </label>
        </div>
      </div>
      <button type="submit" className="create-account-submit">
        Create Account
      </button>
    </form>
  );
}

export default CreateAccountButton;
