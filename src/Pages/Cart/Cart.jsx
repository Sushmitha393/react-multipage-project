import React, { useContext } from "react";
import "./Cart.css";
import { context } from "../../App";

const Cart = () => {
  let { atcdata, del } = useContext(context);
  let amount = atcdata.reduce((prev, item) => prev + item.price, 0);
  return (
    <div className="cart-container">
      <div className="cards">
        <table>
          <thead>
            <tr>
              <th>id</th>
              <th>title</th>
              <th>image</th>
              <th>category</th>
              <th>price</th>
              <th>Delete</th>
            </tr>
          </thead>
          {atcdata.map((e, i) => {
            console.log(e);
            let { id, title, thumbnail, category, price } = e;
            return (
              <tbody key={i}>
                <tr>
                  <th>{i + 1}</th>
                  <th>{title}</th>
                  <th>
                    <img src={thumbnail} alt="loadingggg" />
                  </th>
                  <th>{category}</th>
                  <th>${price}</th>
                  <th>
                    <button onClick={() => del(i)}>Remove</button>
                  </th>
                </tr>
              </tbody>
            );
          })}
        </table>
        <div className="sum">
          <h1>Total Amount : ${amount}</h1>
        </div>
      </div>
    </div>
  );
};

export default Cart;
