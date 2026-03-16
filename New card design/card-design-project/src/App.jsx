import React from "react"
import "./App.css"
import image from './assets/ice-cream.jpeg'


const card = (props) => {
  return (
    <div className="parent">
      <div className="card">

        <div className="card-image">
          <img src={image} alt="icecream"/>
        </div>

        <div className="card-content">
          <h2 className="title">Vanilla Ice cream</h2>

          <div className="card-tag">
            <span>Vegan</span>
            <span>Gluten free</span>
            <span>Organic</span>
          </div>

          <p className="detail">
            Lorem ipsum dolor sit amet consectetur.
          </p>

          <div className="extra">
            <span className="extra-text">Choco chips</span>
            <span className="extra-text">Nuts</span>
          </div>

          <div className="bottom">
            <div>
              <h3 className="price">Rs. 100.00</h3>
              <p className="delivery">+ Rs. 50 delivery</p>
            </div>

            <button className="btn">Add to cart</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default card;