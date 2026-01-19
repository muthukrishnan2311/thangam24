import React, { useState } from "react";

function Billing() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const addItem = () => {
    setItems([...items, { name, price: parseFloat(price) }]);
    setName("");
    setPrice("");
  };

  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="card billing fade-in">
      <h2>Billing</h2>
      <div className="controls">
        <input
          className="input"
          type="text"
          placeholder="Item Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="input"
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <button className="btn secondary" onClick={addItem}>Add to Bill</button>
      </div>

      <ul>
        {items.map((item, index) => (
          <li key={index} className="coffee-item">
            <div style={{fontWeight:600}}>{item.name}</div>
            <div className="muted">${item.price}</div>
          </li>
        ))}
      </ul>

      <div className="total">Total: ${total.toFixed(2)}</div>
    </div>
  );
}

export default Billing;
