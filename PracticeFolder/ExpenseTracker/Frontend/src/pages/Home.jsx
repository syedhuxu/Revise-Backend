import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios";

const Home = () => {
  const { user, logout } = useAuth();

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  const [errorMsg, setErrorMsg] = useState("");

  const [expenses, setExpenses] = useState([]);
  const totalSpent = expenses.reduce(
    (sum, item) => sum + Number(item.amount),
    0,
  );
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  };

  const handleAddExpense = async (e) => {
    e.preventDefault();
    if (!title.trim() || !amount || !category.trim()) {
      setErrorMsg("Please fill in all fields");

      setTimeout(() => {
        setErrorMsg("");
      }, 2000);
      return;
    }
    setErrorMsg("");
    try {
      const res = await api.post(
        "/expenses/setExpense",
        {
          title,
          amount,
          category,
        },
        { withCredentials: true },
      );
      setExpenses((prevExpenses) => [...prevExpenses, res.data.expense]);
      setTitle("");
      setAmount("");
      setCategory("");
    } catch (error) {
      console.error("Error adding expense:", error);
    }
  };

  const handleDeleteExpense = async (id) => {
    try {
      await api.delete(`/expenses/deleteExpense/${id}`, {
        withCredentials: true,
      });
      setExpenses((prevExpenses) =>
        prevExpenses.filter((expense) => expense._id !== id),
      );
    } catch (error) {
      console.error("Error deleting expense:", error);
    }
  };

  useEffect(() => {
    let ignore = false;

    async function fetchExpenses() {
      try {
        const res = await api.get("/expenses/getExpenses");
        if (!ignore) {
          setExpenses(res.data.expenses);
        }
      } catch (error) {
        console.error("Failed to fetch expenses:", error);
      }
    }

    fetchExpenses();
    return () => {
      ignore = true;
    };
  }, []);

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
          <p className="error-msg">{errorMsg}</p>
        </form>
      </section>

      <section className="expense-list-section">
        {expenses.map((expense, id) => {
          const currentId = expense._id || expense.id || id;

          return (
            <div key={currentId} className="expense">
              <h2>{expense.title}</h2>
              <p>Amount: ₹{expense.amount}</p>
              <p>Category: {expense.category}</p>
              <p>
                {/* Inside the component where you render the expense card */}
                <p>
                  Date:{" "}
                  {new Date(expense.date).toLocaleString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                  })}
                </p>
              </p>
              <button onClick={() => handleDeleteExpense(currentId)}>
                Delete
              </button>
            </div>
          );
        })}
      </section>
    </main>
  );
};

export default Home;
