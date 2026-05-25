import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

import Home from "./pages/Home.jsx";
import Services from "./pages/Services.jsx";
import Book from "./pages/Book.jsx";
import Parts from "./pages/Parts.jsx";
import Account from "./pages/Account.jsx";
import Contact from "./pages/Contact.jsx";
import CurrentCart from "./pages/currentCart.jsx";
import MyAccount from "./pages/MyAccount.jsx";
import MyBookings from "./pages/MyBookings.jsx";
import MyOrders from "./pages/MyOrders.jsx";

function App() {
  const [myCart, setMyCart] = useState([]);
  const [user, setUser] = useState(null);
  const [checkout, setCheckout] = useState(0);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  useEffect(() => {
    async function getBookings() {
      if (!user) {
        setBookings([]);
        console.log("1");
        return;
      }

      try {
        const response = await fetch(
          "http://localhost/tuning-api/get-bookings.php",
        );

        const data = await response.json();

        const userBookings = data.filter((curr) => curr.email === user.email);



        setBookings(userBookings);
      } catch (error) {
        console.log("Error fetching bookings: ", error);
      }
    }
    getBookings();
  }, [user]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home user={user} />} />
        <Route path="/services" element={<Services user={user} />} />
        <Route path="/book" element={<Book user={user} />} />
        <Route
          path="/parts"
          element={
            <Parts
              user={user}
              myCart={myCart}
              setMyCart={setMyCart}
              setCheckout={setCheckout}
              checkout={checkout}
            />
          }
        />
        <Route
          path="/account"
          element={<Account user={user} setUser={setUser} />}
        />
        <Route path="/contact" element={<Contact user={user} />} />
        <Route
          path="/mycart"
          element={
            <CurrentCart
              user={user}
              myCart={myCart}
              setMyCart={setMyCart}
              checkout={checkout}
              setCheckout={setCheckout}
            />
          }
        />
        <Route
          path="/myaccount"
          element={<MyAccount setUser={setUser} user={user} />}
        />
        <Route
          path="/myaccount/bookings"
          element={<MyBookings user={user} bookings={bookings} />}
        />
        <Route
          path="/myaccount/orders"
          element={<MyOrders user={user}/>}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
