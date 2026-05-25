import {Link} from "react-router-dom";


function PriceCard(props) {
    const listElem = props.listElem;

    return <>
        <div className="price-card">
          <h3>{props.title}</h3>
          <p>
            {props.paragraph}
          </p>
          <h2>{props.price}</h2>
          <ul className="custom-list">
            {
                listElem.map((curr, index) => {
                    return <li key={index}>{curr}</li>
                })
            }
          </ul>

          <Link to="/book">Book This Service</Link>
        </div>
    </>
}

export default PriceCard;