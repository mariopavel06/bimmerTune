const brands = [
  "Garrett",
  "Borla",
  "K&N",
  "AC Schnitzer",
  "Brabus",
  "Tial",
  "AEM",
  "BC Racing",
  "Mishimoto",
  "NGK",
  "Aeromotive",
  "HKS",
];

function FeaturedBrands() {
  return (
    <>
      <div className="featured-brands">
        <div className="container">
          <div className="row">
            <div className="col center">
              <h1>Featured Brands</h1>
            </div>
          </div>
          <div className="featured-brands-grid">
            {brands.map((brand, index) => {
              return (
                <div key={index} className="brand">
                  <p>{brand}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="line"></div>
    </>
  );
}

export default FeaturedBrands;
