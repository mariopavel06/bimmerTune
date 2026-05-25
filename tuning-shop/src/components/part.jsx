function Part({
  imgSrc,
  title,
  category,
  text,
  price,
  myCart,
  setMyCart,
  setCheckout,
  buy,
  id
}) {
  const numericPrice = Number(price.replace(/[$,]/g, ""));

  return (
    <>
      <div className="part">
        <img src={imgSrc} alt={title} />
        <h5>{category}</h5>
        <h2>{title}</h2>
        <p>{text}</p>
        <div className="price-button">
          <h3>{price}</h3>
          <button
            onClick={() => {
              const currPart = {
                imgSrc: imgSrc,
                title: title,
                category: category,
                text: text,
                price: price,
                id: id,
              };

              if (buy === true) {
                setMyCart((prevCart) => [...prevCart, currPart]);
                setCheckout((prevSum) => prevSum + numericPrice);
              }
                else {
                  setMyCart((prevCart) => prevCart.filter((part) => part.id !== id));
                  setCheckout((prev) => prev - numericPrice);
                }
            }}
          >
            {buy === true ? "Add to Cart" : "Remove"}
          </button>
        </div>
      </div>
    </>
  );
}

export default Part;
