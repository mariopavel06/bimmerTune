import PriceCards from './priceCards.jsx';

function ServicesTitle() {
    return <>
        <div className="form">
        <div className="container">
          <div className="row">
            <div className="col">
              <h1 className="title-form">Our Services</h1>
            </div>
          </div>
          <div className="row">
            <div className="col">
              <h4 className="subtitle-form">
                Professional tuning packages designed for every level of performance enhancement
              </h4>
            </div>
          </div>
        </div>
        <div className="line"></div>

        <PriceCards></PriceCards>
    </div>
    </>
}

export default ServicesTitle;