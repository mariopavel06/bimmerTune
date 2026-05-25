import Header from "../components/header.jsx";
import Footer from "../components/footer.jsx";

function MyOrders({ user }) {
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
                <h1>Your Orders</h1>
              </div>
            </div>

            <div className="row">
              <div className="col-md-12">
                <p>All of the orders you have on Bimmer Tune.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="line"></div>
      <Footer />
    </>
  );
}

export default MyOrders;
