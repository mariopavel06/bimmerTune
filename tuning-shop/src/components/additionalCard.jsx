function AdditionalCard({title, price, text}) {
    return <>
        <div className="additional-card">
            <h3>{title}</h3>
            <h5>{price}</h5>
            <p>{text}</p>
        </div>
    </>
}

export default AdditionalCard;