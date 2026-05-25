import AdditionalCard from './additionalCard.jsx';

const row = [
    {
        title: "Dyno Testing",
        price: "$150/hour",
        text: "Baseline and post-tune power runs"
    },
    {
        title: "Transmission Tuning",
        price: "$499",
        text: "Optimize shift points and firmness"
    },
    {
        title: "DSG/DCT Tuning",
        price: "$599",
        text: "Faster shifts and launch control"
    },
    {
        title: "Data Logging",
        price: "$199",
        text: "Track performance analysis"
    },
    {
        title: "Diagnostic Scan",
        price: "$99",
        text: "Full vehicle diagnostic check"
    },
    {
        title: "Tune Revision",
        price: "$199",
        text: "Fine-tune adjustments post-install"
    }
]

function ServicesBand() {
    return <>
        <div className="services-band">
            <div className="container services-center">
                <h2>Additional Services</h2>
                <div className="add-cards">
                    {
                        row.map((card, index) => {
                            return <AdditionalCard key={index} title={card.title} price={card.price} text={card.text} />
                        })
                    }
                </div>
            </div>
        </div>
    </>


}

export default ServicesBand;