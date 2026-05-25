import { FaShoppingCart } from "react-icons/fa";
import {Link} from "react-router-dom";
import CurrentCart from '../pages/currentCart.jsx';

function ShopButton({ myCart, checkout }) {
  return (
    <Link
      to="/mycart"
      className="shop-btn"
    >
      <FaShoppingCart />
      <span>{myCart.length} Your Cart</span>
    </Link>
  );
}

export default ShopButton;
