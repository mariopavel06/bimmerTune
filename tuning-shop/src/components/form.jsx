import FormCardPersonalInfo from "./formCard.jsx";
import FormCardVehicleInfo from "./formCardVehicleInfo.jsx";
import FormCardAppointment from "./formCardAppointment.jsx";
import QuestionsBand from "./questionsBand.jsx";

import { FaCheck } from "react-icons/fa";

import { useNavigate } from "react-router-dom";

function Form() {
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch(
        "http://localhost/tuning-api/create-booking.php",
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
        throw new Error(result.message || "Failed to submit booking");
      }
      alert("Booking successful!");
      navigate("/myaccount/bookings");

      e.target.reset();
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Something went wrong. Please try again.");
    }
  }

  return (
    <>
      <div className="form">
        <div className="container">
          <div className="row">
            <div className="col">
              <h1 className="title-form">Book Your Appointment</h1>
            </div>
          </div>

          <div className="row">
            <div className="col">
              <h4 className="subtitle-form">
                Fill out the form below and we'll get back to you within 24
                hours
              </h4>
            </div>
          </div>
        </div>

        <div className="line"></div>

        <form onSubmit={handleSubmit}>
          <FormCardPersonalInfo />
          <FormCardVehicleInfo />
          <FormCardAppointment />

          <div className="center-form">
            <button type="submit" className="form-btn">
              <FaCheck />
              Submit Booking Request
            </button>

            <p>
              * Required field. We'll contact you within 24 hours to confirm
              your appointment.
            </p>
          </div>
        </form>
      </div>

      <QuestionsBand />
    </>
  );
}

export default Form;
