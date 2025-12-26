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
    <div>
      <h2>Coffee List</h2>
      <ul>
        {coffees.map((c) => (
          <li key={c.id}>
            {c.name} - ${c.price}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CoffeeList;
