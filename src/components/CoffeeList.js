import React, { useState, useEffect } from "react";
import CoffeeService from "../services/CoffeeService";

function CoffeeList() {
  const [coffees, setCoffees] = useState([]);

  useEffect(() => {
    CoffeeService.getAllCoffee()
      .then((res) => setCoffees(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="card coffee-list fade-in">
      <h2>Coffee List</h2>
      <ul>
        {coffees.map((c) => (
          <li key={c.id} className="coffee-item">
            <div style={{fontWeight:700}}>{c.name}</div>
            <div className="muted">${c.price}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CoffeeList;
