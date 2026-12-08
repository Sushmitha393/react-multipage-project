import React, { useEffect, useState } from "react";
import Navbar from "./Components/Navbar/Navbar";
import Home from "./Pages/Home/Home";
import Clock from "./Pages/Clock/Clock";
import QR from "./Pages/QR/QR";
import Products from "./Pages/Products/Products";
import Cart from "./Pages/Cart/Cart";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useContext } from "react";
import { createContext } from "react";
import axios from "axios";

export let context = createContext();

const App = () => {
  const [data, setdata] = useState([]);

  let task = async () => {
    let data = await axios.get("https://dummyjson.com/products");
    setdata(data.data.products);
  };

  useEffect(() => {
    task();
  }, []);

  let [atcdata, set_atcdata] = useState([]);

  let atc = (e) => {
    if (confirm("Confirm!! item to add to cart??")) {
      let copydata = [...atcdata];
      copydata.push(e);
      set_atcdata(copydata);
    }
  };

  let del = (ind) => {
    if (confirm("Remove item from cart??")) {
      let copydata = [...atcdata];
      copydata.splice(ind, 1);
      set_atcdata(copydata);
    }
  };

  return (
    <div>
      <div className="app-container">
        <BrowserRouter>
          <context.Provider
            value={{ data, atc, del, atcdata, count: atcdata.length }}
          >
            <Navbar />
            <Routes>
              <Route path="/home" element={<Home />} />
              <Route path="/clock" element={<Clock />} />
              <Route path="/qr" element={<QR />} />
              <Route path="/products" element={<Products />} />
              <Route path="/cart" element={<Cart />} />
            </Routes>
          </context.Provider>
        </BrowserRouter>
      </div>
    </div>
  );
};

export default App;
