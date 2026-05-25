import { Link } from "react-router-dom";

function Tail() {
  return (
    <>
      <div className="tail">
        <h1>Ready to Transform Your Ride?</h1>
        <h4>
          Book your appointment today and experience the Bimmer difference
        </h4>
        <Link to="/book" id="link">Schedule Your Tune</Link>
      </div>
    </>
  );
}

export default Tail;
