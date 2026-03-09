import React, { useState } from "react";
import "./App.css";

/* IMPORT IMAGES */
import apple from "./apple.jpeg";
import banana from "./banana.jpeg";
import papaya from "./papaya.jpeg";
import mango from "./mango.jpeg";
import pineapple from "./pineapple.jpeg";
import strawberry from "./strawberry.jpeg";
import watermelon from "./watermelon.jpeg";
import grapes from "./grapes.jpeg";
import kiwi from "./kiei.jpeg";
import pomegranate from "./pomegranate.jpg";
import guava from "./gauva.jpeg";
import cherry from "./cherry.jpeg";
import peach from "./peach.jpeg";
import pear from "./pear.jpeg";
import plum from "./plum.jpeg";
import blueberry from "./blueberry.jpeg";
import raspberry from "./raspberry.jpeg";
import blackberry from "./blackberry.jpeg";
import dragonfruit from "./dragonfruit.jpeg";
import coconut from "./coconut.jpeg";
import fig from "./fig.jpeg";
import lychee from "./lychee.jpg";
import custardapple from "./custardapple.jpeg";
import jackfruit from "./jackfruit.jpeg";

/* FRUIT DATA */
const fruitsData = [
{ id:1,name:"Apple",price:50,image:apple},
{ id:2,name:"Banana",price:20,image:banana},
{ id:3,name:"Orange",price:30,image:papaya},
{ id:4,name:"Mango",price:60,image:mango},
{ id:5,name:"Pineapple",price:80,image:pineapple},
{ id:6,name:"Strawberry",price:120,image:strawberry},
{ id:7,name:"Watermelon",price:40,image:watermelon},
{ id:8,name:"Papaya",price:35,image:papaya},
{ id:9,name:"Grapes",price:90,image:grapes},
{ id:10,name:"Kiwi",price:100,image:kiwi},
{ id:11,name:"Pomegranate",price:110,image:pomegranate},
{ id:12,name:"Guava",price:45,image:guava},
{ id:13,name:"Cherry",price:150,image:cherry},
{ id:14,name:"Peach",price:130,image:peach},
{ id:15,name:"Pear",price:70,image:pear},
{ id:16,name:"Plum",price:95,image:plum},
{ id:17,name:"Blueberry",price:160,image:blueberry},
{ id:18,name:"Raspberry",price:170,image:raspberry},
{ id:19,name:"Blackberry",price:165,image:blackberry},
{ id:20,name:"Dragon Fruit",price:140,image:dragonfruit},
{ id:21,name:"Coconut",price:50,image:coconut},
{ id:22,name:"Fig",price:120,image:fig},
{ id:23,name:"Lychee",price:135,image:lychee},
{ id:24,name:"Custard Apple",price:75,image:custardapple},
{ id:25,name:"Jackfruit",price:65,image:jackfruit}
];

function App() {

  const [cart, setCart] = useState({});

  const increase = (fruit) => {
    setCart((prev) => ({
      ...prev,
      [fruit.id]: {
        ...fruit,
        qty: (prev[fruit.id]?.qty || 0) + 1
      }
    }));
  };

  const decrease = (fruit) => {
    setCart((prev) => {
      if (!prev[fruit.id]) return prev;

      const newQty = prev[fruit.id].qty - 1;

      if (newQty <= 0) {
        const newCart = { ...prev };
        delete newCart[fruit.id];
        return newCart;
      }

      return {
        ...prev,
        [fruit.id]: { ...fruit, qty: newQty }
      };
    });
  };

  const items = Object.values(cart);

  const totalItems = items.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.qty * item.price, 0);

  return (
    <div className="container">

      <h1>🍎 Fruit Store</h1>

      <div className="fruit-grid">
        {fruitsData.map((fruit) => (
          <div className="fruit-card" key={fruit.id}>

            <img src={fruit.image} alt={fruit.name} />

            <h3>{fruit.name}</h3>
            <p>₹{fruit.price}</p>

            <div className="buttons">
              <button onClick={() => decrease(fruit)}>-</button>

              <span>{cart[fruit.id]?.qty || 0}</span>

              <button onClick={() => increase(fruit)}>+</button>
            </div>

          </div>
        ))}
      </div>

      <div className="cart">

        <h2>🛒 Cart</h2>

        <p>Total Fruits: {totalItems}</p>

        {items.map((item) => (
          <div key={item.id} className="cart-item">

            <p>{item.name}</p>

            <p>{item.qty} × ₹{item.price}</p>

            <p>₹{item.qty * item.price}</p>

          </div>
        ))}

        <h3>Total Amount: ₹{totalPrice}</h3>

        <button className="order-btn">Order Now</button>

      </div>

    </div>
  );
}

export default App;