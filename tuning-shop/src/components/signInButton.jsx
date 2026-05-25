import { FaEnvelope, FaLock } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function SignInButton({ setUser }) {
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("http://localhost/tuning-api/login.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Login failed");
      }


      const user = result.user;
      localStorage.setItem("user", JSON.stringify(user));

      setUser(user);
      navigate("/myaccount");
    } catch (error) {
      console.error("Login error:", error);
      alert(error.message);
    }
  }

  return (
    <>
      <div className="form-card">
        <form onSubmit={handleSubmit}>
          <div className="form-header">
            <div className="icon-title">
              <h3>Sign In to Your Account</h3>
            </div>
            <p>Please fill in the details below.</p>
          </div>
          <div className="form-container">
            <label htmlFor="email">Email Address *</label>
            <div className="input-icon-wrapper">
              <FaEnvelope className="input-icon" />

              <input
                type="email"
                id="email"
                name="email"
                placeholder="you@example.com"
                required
              />
            </div>
          </div>
          <div className="form-container">
            <label htmlFor="password">Password *</label>
            <div className="input-icon-wrapper">
              <FaLock className="input-icon" />

              <input
                type="password"
                id="password"
                name="password"
                placeholder="Enter your password"
                required
              />
            </div>
          </div>
          <div className="confirmation">
            <div className="label-input-wrapper">
              <input type="checkbox" id="confirmation" name="confirmation" />

              <label htmlFor="confirmation">Remember me</label>
            </div>
            <a href="#">Forgot password?</a>
          </div>

          <button className="sign-in">Sign In</button>
        </form>
      </div>
      <div className="new-acc">
        <p>
          Don't have an account? <a href="#">Create new one</a>
        </p>
      </div>
    </>
  );
}

export default SignInButton;
