import React from "react";
import AddCoffee from "./components/AddCoffee";
import CoffeeList from "./components/CoffeeList";
import Billing from "./components/Billing";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <header className="header">
        <h1>☕ Coffee Shop Billing System</h1>
      </header>
      <AddCoffee />
      <CoffeeList />
      <Billing />
    </div>
  );
}

export default App;
