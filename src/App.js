import React from "react";
import AddCoffee from "./components/AddCoffee";
import CoffeeList from "./components/CoffeeList";
import Billing from "./components/Billing";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>☕ Coffee Shop Billing System</h1>
      <AddCoffee />
      <hr />
      <CoffeeList />
      <hr />
      <Billing />
    </div>
  );
}

export default App;
