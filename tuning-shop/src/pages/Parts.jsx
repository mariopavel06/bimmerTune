import { useState } from "react";

import Header from "../components/header.jsx";
import Footer from "../components/footer.jsx";
import PartsTitle from "../components/partsTitle.jsx";
import PartsFilter from "../components/partsFilter.jsx";
import ShopParts from "../components/ShopParts.jsx";
import PartsBand from "../components/partsBand.jsx";
import FeaturedBrands from "../components/featuredBrands.jsx";
import ShopButton from "../components/shopButton.jsx";

function Parts({ user, myCart, setMyCart, checkout, setCheckout }) {
  const [currBtn, setCurrBtn] = useState("All");

  return (
    <>
      <Header user={user} />
      <PartsTitle />
      <PartsFilter currBtn={currBtn} setCurrBtn={setCurrBtn} />
      <ShopParts currBtn={currBtn} myCart={myCart} setMyCart={setMyCart} setCheckout={setCheckout}/>
      <PartsBand />
      <FeaturedBrands />
      <ShopButton myCart={myCart} checkout={checkout} />
      <Footer />
    </>
  );
}

export default Parts;
