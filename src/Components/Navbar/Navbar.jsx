import React, { useContext } from "react";
import "./Navbar.css";
import Home from "../../Pages/Home/Home";
import Clock from "../../Pages/Clock/Clock";
import QR from "../../Pages/QR/QR";
import Products from "../../Pages/Products/Products";
import Cart from "../../Pages/Cart/Cart";
import { Link } from "react-router-dom";
import { context } from "../../App";

const Navbar = () => {
    let {count}=useContext(context)
  return (
    <div>
      <div className="nav-container">
       
          <Link to="/home">Home</Link>
          <Link to="/clock">clock</Link>
          <Link to="/qr">QR</Link>
          <Link to="/products">Products</Link>
          <Link to="/cart">Cart <span>{count}</span></Link>
    
      </div>
    </div>
  );
};

export default Navbar;
