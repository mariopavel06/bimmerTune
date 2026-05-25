import Header from "../components/header.jsx";
import Footer from "../components/footer.jsx";
import Part from "../components/part.jsx";

import alloyWheels from "../assets/images/parts/alloywheels.jpg";
import brakes from "../assets/images/parts/brakes.jpg";
import coilovers from "../assets/images/parts/coilovers.jpg";
import coldAirIntake from "../assets/images/parts/coldairintake.jpg";
import differential from "../assets/images/parts/differential.jpg";
import fuelInjectors from "../assets/images/parts/fuelinjectors.jpg";
import fuelPump from "../assets/images/parts/fuelpump.jpg";
import intercooler from "../assets/images/parts/intercooler.jpg";
import performanceExhaust from "../assets/images/parts/performanceexhaust.jpg";
import supercharger from "../assets/images/parts/supercharger.jpg";
import turbo from "../assets/images/parts/turbo.jpg";
import ShopCart from "../assets/images/shopcart.svg";

function CurrentCart({ user, myCart, setMyCart, checkout, setCheckout }) {
  return (
    <>
      <Header user={user} />
      <div className="parts-title">
        <div className="container">
          <div className="row">
            <div className="col-md-11">
              <h1>Your Cart</h1>
            </div>
            <div className="col-md-1">
              <img src={ShopCart} />
            </div>
          </div>
          <div className="row">
            <div className="col-md-12">
              <p>The items you have selected to purchase.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="checkout">
        <div className="container">
          <button className="checkout-btn">
            <span>${checkout} Checkout</span>
          </button>
        </div>
      </div>
      <div className="line"></div>
      <div className="container shop-parts-grid current-cart">
        {myCart.map((part) => (
          <Part
            key={part.id}
            imgSrc={part.imgSrc}
            title={part.title}
            category={part.category}
            text={part.text}
            price={part.price}
            id={part.id}
            setMyCart={setMyCart}
            setCheckout={setCheckout  }
            buy={false}
          />
        ))}
      </div>
      <Footer />
    </>
  );
}

export default CurrentCart;
