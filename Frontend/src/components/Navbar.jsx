import { Link } from "react-router-dom";

export default function Navbar({ user, onLogout }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">📚 Online Bookstore</Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/checkout">Cart</Link></li>
            {user?.isAdmin && (
              <li className="nav-item"><Link className="nav-link" to="/admin">Admin</Link></li>
            )}
          </ul>
          {user ? (
            <button className="btn btn-danger ms-3" onClick={onLogout}>Logout</button>
          ) : (
            <>
              <Link className="btn btn-warning ms-3" to="/login">Login</Link>
              <Link className="btn btn-light ms-2" to="/signup">Signup</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
