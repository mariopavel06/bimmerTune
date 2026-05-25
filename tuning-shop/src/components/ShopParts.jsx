import { useEffect, useState } from "react";
import Part from "./part.jsx";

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

const imageMap = {
  "alloywheels.jpg": alloyWheels,
  "brakes.jpg": brakes,
  "coilovers.jpg": coilovers,
  "coldairintake.jpg": coldAirIntake,
  "differential.jpg": differential,
  "fuelinjectors.jpg": fuelInjectors,
  "fuelpump.jpg": fuelPump,
  "intercooler.jpg": intercooler,
  "performanceexhaust.jpg": performanceExhaust,
  "supercharger.jpg": supercharger,
  "turbo.jpg": turbo,
};

function ShopParts({ currBtn, myCart, setMyCart, setCheckout }) {
  const [parts, setParts] = useState([]);

  useEffect(() => {
    async function fetchParts() {
      try {
        const response = await fetch(
          `http://localhost/tuning-api/get-parts.php?category=${encodeURIComponent(
            currBtn,
          )}`,
        );

        const data = await response.json();

        setParts(data);
      } catch (error) {
        console.error("Error fetching parts:", error);
      }
    }

    fetchParts();
  }, [currBtn]);

  return (
    <section className="shop-parts">
      <div className="container shop-parts-grid">
        {parts.map((part) => (
          <Part
            key={part.id}
            id={part.id}
            imgSrc={imageMap[part.image_name]}
            title={part.title}
            category={part.category}
            text={part.description}
            price={`$${Number(part.price).toLocaleString()}`}
            myCart={myCart}
            setMyCart={setMyCart}
            setCheckout={setCheckout}
            buy={true}
          />
        ))}
      </div>
    </section>
  );
}

export default ShopParts;
