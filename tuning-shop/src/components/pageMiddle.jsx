import { Link } from "react-router-dom";

function PageMiddle() {
  return (
    <>
      <div className="page middle">
        <div className="container">
          <div className="row">
            <div className="col-md-12 center">
              <h1 className="title">Unleash Your Engine's Full Potential</h1>
            </div>
          </div>
          <div className="row">
            <div className="col-md-12 center">
              <h3>
                Professional ECU tuning, dyno testing, and performance upgrades.
                Over 15 years of experience pushing cars to their limits.
              </h3>
            </div>
          </div>
          <div className="row">
            <div className="buttons">
              <Link id="btn1" to="/book">
                Book your tune
              </Link>
              <Link id="btn2" to="/services">
                View Services
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default PageMiddle;
