import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "./navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [profileImage, setProfileImage] = useState(null);

  const token = localStorage.getItem("token");
  const username = localStorage.getItem("username");

  useEffect(() => {
    if (token) {
      fetch("http://127.0.0.1:8000/api/user/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.profile_image) {
            setProfileImage(`http://127.0.0.1:8000${data.profile_image}`);
          }
        })
        .catch(() => console.log("Failed to load profile image"));
    }
  }, [token]);

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="brand">
        <Link to="/">Picksy</Link>
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/cart">Cart</Link>

        <div className="profile">
          <img
            src={
              profileImage ||
              "https://cdn-icons-png.flaticon.com/512/847/847969.png"
            }
            alt="profile"
            className="profile-img"
            onClick={() => setOpen(!open)}
          />

          {open && (
            <div className="dropdown">
              {!token ? (
                <>
                  <Link to="/login" onClick={() => setOpen(false)}>
                    Login
                  </Link>
                  <Link to="/register" onClick={() => setOpen(false)}>
                    Register
                  </Link>
                </>
              ) : (
                <>
                  <span className="dropdown-user">👋 {username}</span>
                  <Link to="/orders" onClick={() => setOpen(false)}>
                    Orders
                  </Link>
                  <button onClick={logout}>Logout</button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
