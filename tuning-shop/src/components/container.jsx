import Card from "./card.jsx";

import Speedometer from '../assets/images/speedometer.svg'
import Wrench from '../assets/images/wrench.svg'
import Cup from '../assets/images/cup.svg'
import People from '../assets/images/people.svg'

const cards = [
  {
    title: "Dyno Testing",
    text: "State-of-the-art dyno facility for precise power measurement and optimization.",
    source: Speedometer,
  },
  {
    title: "Custom Tuning",
    text: "Every tune is custom-tailored to your specific vehicle and performance goals.",
    source: Wrench
  },
  {
    title: "Race Proven",
    text: "Our tuning techniques have powered championship-winning race cars.",
    source: Cup,
  },
  {
    title: "Expert team",
    text: "Certified technicians with decades of combined tuning experience.",
    source: People,
  },
];

function Container() {
  return (
    <>
      <div className="cards">
        <div className="container">
          <div className="row">
            {cards.map((card, index) => {
              return (
                <div key={index} className="col-md-3">
                  <Card title={card.title} text={card.text} source={card.source}></Card>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}

export default Container;
