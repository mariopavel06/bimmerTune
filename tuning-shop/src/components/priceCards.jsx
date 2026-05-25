import PriceCard from './priceCard.jsx';

const cards = [
    {
        title: "Stage 1 ECU Tune",
        paragraph: "Perfect for stock vehicles looking for safe, reliable power gains",
        price: "$599",
        listElem: [
            "15-25% HP increase", "20-30% torque increase", "Improved throttle response", "Better fuel efficiency", "Factory reliability maintained", "Lifetime tune updates"
        ] ,
    },
    {
        title: "Stage 2 ECU Tune",
        paragraph: "For vehicles with bolt-on modifications seeking maximum performance",
        price: "$899",
        listElem: [
            "25-40% HP increase",
            "30-50% torque increase",
            "Custom fuel mapping",
            "Advanced ignition timing",
            "Rev limit adjustment",
            "Launch control (if supported)",
            "3 dyno pulls included",
            "Lifetime tune updates"
        ]
    },
    {
        title: "Stage 3 Custom Tune",
        paragraph: "Full custom tuning for heavily modified or forced induction vehicles",
        price: "$1,499",
        listElem: [
            "40-60% HP increase",
            "Unlimited dyno time",
            "Custom E85 mapping",
            "Flex fuel support",
            "Advanced boost control",
            "Complete ECU calibration",
            "Track day support",
            "Priority scheduling"
        ]
    }
]

function PriceCards() {
  return (
    <>
      <div className="price-cards">
        {
            cards.map((curr, index) => {
                return <PriceCard key={index} title={curr.title} paragraph={curr.paragraph} price={curr.price} listElem={curr.listElem}></PriceCard> 
            })
        }
      </div>
    </>
  );
}


export default PriceCards;