import { useAuth } from "../context/AuthContext";

const Home = () => {
  const { user, logout } = useAuth();
  const totalSpent = 0;

  return (
    <main>
      <header className="home-header">
        <div>Welcome back</div>
        <div>{user?.name || user?.user?.name || "User"}</div>
        <div>Total Spent: ₹{totalSpent}</div>
        <button onClick={logout}>Logout</button>
      </header>
    </main>
  );
};

export default Home;
