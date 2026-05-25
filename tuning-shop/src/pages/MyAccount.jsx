import { useNavigate, Navigate, Link } from "react-router-dom";

import Header from "../components/header.jsx";
import Footer from "../components/footer.jsx";

import AccountIcon from "../assets/images/person.svg";

function MyAccount({ setUser, user }) {
  const navigate = useNavigate();
  if (!user) {
    return <Navigate to="/account" replace />;
  }

  let index = 1;

  function handleLogout() {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  }
  return (
    <>
      <Header user={user} />

      <div className="myacc">
        <div className="parts-title">
          <div className="container">
            <div className="row">
              <div className="col-md-11">
                <h1>Welcome, {user.firstName}</h1>
              </div>

              <div className="col-md-1">
                <img src={AccountIcon} alt="Account icon" />
              </div>
            </div>

            <div className="row">
              <div className="col-md-12">
                <p>Your profile on Bimmer Tune.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="line"></div>

        <section className="container tuning-process">
          <ol className="tune-process-list">
            <li>
              <div className="step-number">{index++}</div>
              <div className="step-content">
                <h4>Email Address</h4>
                <p>{user.email}</p>
              </div>
            </li>

            <li>
              <div className="step-number">{index++}</div>
              <div className="step-content">
                <h4>First Name</h4>
                <p>{user.firstName}</p>
              </div>
            </li>

            <li>
              <div className="step-number">{index++}</div>
              <div className="step-content">
                <h4>Last Name</h4>
                <p>{user.lastName}</p>
              </div>
            </li>
          </ol>
        </section>
        <div className="container btns">
          <div className="booking-redirect">
            <Link to="/myaccount/bookings">
              <h4>Bookings</h4>
              <p>Click to see your bookings!</p>
            </Link>
          </div>
          <div className="booking-redirect">
            <Link to="/myaccount/orders">
              <h4>Orders</h4>
              <p>Click to see your orders!</p>
            </Link>
          </div>
          <button className="booking-redirect" onClick={handleLogout}>
            <h4>Log Out</h4>
          </button>

        </div>
      </div>
      <Footer />
    </>
  );
}

export default MyAccount;
