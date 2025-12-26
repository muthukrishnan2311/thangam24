import React, { useState } from "react";
import CoffeeService from "../services/CoffeeService";

function AddCoffee() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const handleAdd = () => {
    CoffeeService.addCoffee({ name, price: parseFloat(price) })
      .then(() => {
        alert("Coffee added!");
        setName("");
        setPrice("");
      })
      .catch((err) => console.error(err));
  };

  return (
    <div>
      <h2>Add Coffee</h2>
      <input
        type="text"
        placeholder="Coffee Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      <button onClick={handleAdd}>Add Coffee</button>
    </div>
  );
}

export default AddCoffee;
