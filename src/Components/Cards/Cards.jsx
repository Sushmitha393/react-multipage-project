import React, { useContext } from "react";
import "./Cards.css";
import { context } from "../../App";

const Cards = () => {
  let { data, atc } = useContext(context);
  return (
    <div>
      <div className="card-container">
        <div className="cards">
          {data.map((e, i) => {
            let { id, thumbnail, title, description, price, category } = e;
            return (
              <div key={i} className="card">
                <h1>{i+1}</h1>
                <h1>{title}</h1>
                <img src={thumbnail} alt="loading" />
                <p>{description}</p>
                <h3>{category}</h3>
                <h3>${price}</h3>
                <button onClick={() => atc(e)}>Add to cart</button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Cards;
