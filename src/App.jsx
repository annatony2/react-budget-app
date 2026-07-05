import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("Income");

  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = () => {
    if (description.trim() === "" || amount === "") {
      alert("Please fill all fields");
      return;
    }

    const newTransaction = {
      id: Date.now(),
      description,
      amount: Number(amount),
      type,
    };

    setTransactions([...transactions, newTransaction]);

    setDescription("");
    setAmount("");
    setType("Income");
  };

  const deleteTransaction = (id) => {
    setTransactions(
      transactions.filter((transaction) => transaction.id !== id)
    );
  };

  const income = transactions
    .filter((t) => t.type === "Income")
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "Expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income - expense;

  return (
    <div className="app">
      <h1>💰 Budget Tracker</h1>
<p className="subtitle">
  Manage your income and expenses efficiently
</p>
      <div className="container">
        <div className="summary">
          <div className="card balance">
            <h2>Balance</h2>
            <p>₹{balance}</p>
          </div>

          <div className="card income">
            <h2>Income</h2>
            <p>₹{income}</p>
          </div>

          <div className="card expense">
            <h2>Expense</h2>
            <p>₹{expense}</p>
          </div>
        </div>

        <div className="transaction-form">
          <h2>Add Transaction</h2>

          <input
            type="text"
            placeholder="Enter Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <input
            type="number"
            placeholder="Enter Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option>Income</option>
            <option>Expense</option>
          </select>

          <button onClick={addTransaction}>
            Add Transaction
          </button>
        </div>

        <div className="transactions">
          <h2>Transactions</h2>

          {transactions.length === 0 ? (
            <p>No transactions yet.</p>
          ) : (
            <ul className="transaction-list">
              {transactions.map((transaction) => (
                <li
                  key={transaction.id}
                  className={
                    transaction.type === "Income"
                      ? "income-item"
                      : "expense-item"
                  }
                >
                  <div>
                    <strong>{transaction.description}</strong>
                    <br />
                    {transaction.type === "Income" ? "+" : "-"}₹{transaction.amount}
                  </div>

                  <div>
                    <span>{transaction.type}</span>

                    <button
                      className="delete-btn"
                      onClick={() =>
                        deleteTransaction(transaction.id)
                      }
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;