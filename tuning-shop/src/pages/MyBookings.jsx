import Header from "../components/header.jsx";
import Footer from "../components/footer.jsx";

function MyBookings({ user, bookings }) {
  if (!user) {
    return (
      <>
        <Header user={user}></Header>
        <p>You need to sign in first!</p>
        <Footer></Footer>
      </>
    );
  }
  return (
    <>
      <Header />
      <div className="my-bookings">
        <div className="parts-title">
          <div className="container">
            <div className="row">
              <div className="col-md-12">
                <h1>Your Bookings</h1>
              </div>
            </div>

            <div className="row">
              <div className="col-md-12">
                <p>All of the bookings you have on Bimmer Tune.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="line"></div>
      <div className="render-bookings container">
        {
            bookings.map((booking) => {
                return <div key={booking.id} className="booking">
                    <h3>{booking.service.toUpperCase()}</h3>
                    <p>{booking.preferred_date}</p>
                    <p>{booking.preferred_time.toUpperCase()}</p>
                </div>
            })
        }
      </div>
      <Footer />
    </>
  );
}

export default MyBookings;
