import React, { useState, useEffect } from "react";
import CoffeeService from "../services/CoffeeService";

function AddCoffee() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (success || error) {
      const t = setTimeout(() => {
        setSuccess("");
        setError("");
      }, 4000);
      return () => clearTimeout(t);
    }
  }, [success, error]);

  const saveOffline = (coffee) => {
    try {
      const pending = JSON.parse(localStorage.getItem("pendingCoffees") || "[]");
      pending.push(coffee);
      localStorage.setItem("pendingCoffees", JSON.stringify(pending));
      setSuccess("Saved locally — will sync when online");
    } catch (e) {
      setError("Failed to save locally");
    }
  };

  const handleAdd = async (e) => {
    if (e) e.preventDefault();
    setError("");
    setSuccess("");

    const trimmedName = name.trim();
    const parsedPrice = parseFloat(price);

    if (!trimmedName) {
      setError("Please enter a coffee name.");
      return;
    }
    if (Number.isNaN(parsedPrice) || parsedPrice <= 0) {
      setError("Please enter a valid positive price.");
      return;
    }

    const payload = { name: trimmedName, price: parsedPrice };
    setLoading(true);
    try {
      await CoffeeService.addCoffee(payload);
      setSuccess("Coffee added successfully!");
      setName("");
      setPrice("");
    } catch (err) {
      console.error(err);
      if (!navigator.onLine) {
        saveOffline(payload);
      } else if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError("Failed to add coffee. Check server or network.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="card add-coffee fade-in" onSubmit={handleAdd} aria-live="polite">
      <h2>Add Coffee</h2>
      <div className="controls">
        <input
          className="input"
          type="text"
          placeholder="Coffee Name"
          value={name}
          aria-label="Coffee name"
          onChange={(e) => setName(e.target.value)}
          disabled={loading}
        />
        <input
          className="input"
          type="number"
          step="0.01"
          placeholder="Price"
          value={price}
          aria-label="Price"
          onChange={(e) => setPrice(e.target.value)}
          disabled={loading}
        />
        <button
          className="btn primary"
          type="submit"
          disabled={loading}
          aria-busy={loading}
        >
          {loading ? "Adding..." : "Add Coffee"}
        </button>
      </div>

      {success && <div style={{ color: "#d1fae5", marginTop: 10 }}>{success}</div>}
      {error && <div style={{ color: "#ffd6d6", marginTop: 10 }}>{error}</div>}
    </form>
  );
}

export default AddCoffee;
