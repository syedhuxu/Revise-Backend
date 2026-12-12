import "../nav.scss";
import { useNavigate } from "react-router-dom";
const Navbar = () => {
  const navitage = useNavigate();

  return (
    <nav className="nav-bar">
      <p>Insta</p>
      <button
        onClick={() => {
          navitage("/create-post");
        }}
        className="button"
      >
        New Post
      </button>
    </nav>
  );
};

export default Navbar;
