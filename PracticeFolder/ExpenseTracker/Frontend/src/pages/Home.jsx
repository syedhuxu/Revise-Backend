import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const Home = () => {
  const { user, logout } = useAuth();
  const totalSpent = 0;

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  };

  const handleAddExpense = (e) => {
    e.preventDefault();
    if (!title.trim() || !amount || !category.trim()) return;
    console.log({ title, amount: Number(amount), category });
  };
  return (
    <main>
      <header className="home-header">
        <div>{getGreeting()}</div>{" "}
        <div>{user?.name || user?.user?.name || "User"}</div>
        <div>Total Spent: ₹{totalSpent}</div>
        <button onClick={logout}>Logout</button>
      </header>
      <section className="expense-form-section">
        <form onSubmit={handleAddExpense}>
          <div>
            <label htmlFor="title">Title</label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Coffee & Snacks"
            />
          </div>

          <div>
            <label htmlFor="amount">Amount</label>
            <input
              id="amount"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="e.g. 180"
            />
          </div>

          <div>
            <label htmlFor="category">Category</label>
            <input
              id="category"
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="e.g. Food"
            />
          </div>

          <button type="submit">Add Expense</button>
        </form>
      </section>
    </main>
  );
};

export default Home;
