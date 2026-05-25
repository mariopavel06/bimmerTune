function Card(props) {
    return <>
        <div className="custom-card">
            <img src={props.source} className="card-image"></img>
            <h3>{props.title}</h3>
            <h5>{props.text}</h5>
        </div>
    </>
}

export default Card;