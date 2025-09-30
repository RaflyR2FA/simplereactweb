import { Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import Team from "./pages/Team";
import Contact from "./pages/Contact";
import Book from "./pages/Book";
import CategoryPage from "./pages/CategoryPage";
import ScrollToTop from "./utils/ScrollToTop";
import './Nav.css';

function App() {
  return (
    <>
      {/* Header */}
      <div className="container">
        <header className="d-flex flex-wrap align-items-center justify-content-center justify-content-md-between py-3 mb-4 border-bottom">
          <div className="col-md-3 mb-2 mb-md-0">
            <NavLink
              to="/"
              className="d-inline-flex align-items-center link-body-emphasis text-decoration-none"
            >
              <i
                className="fa-solid fa-book fa-2xl"
                style={{ color: "#0091ff" }}
              ></i>
              <span className="ms-2 fs-4">Bookstore</span>
            </NavLink>
          </div>

          <ul className="nav col-12 col-md-auto mb-2 justify-content-center mb-md-0">
            <li>
              <NavLink to="/" className="nav-link px-2 header-link">
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/book" className="nav-link px-2 header-link">
                Book
              </NavLink>
            </li>
            <li>
              <NavLink to="/team" className="nav-link px-2 header-link">
                Team
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className="nav-link px-2 header-link">
                Contact
              </NavLink>
            </li>
          </ul>

          <div className="col-md-3 text-end">
            <button type="button" className="btn btn-outline-primary me-2">
              Login
            </button>
            <button type="button" className="btn btn-primary">
              Register
            </button>
          </div>
        </header>
      </div>

      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/book" element={<Book />} />
        <Route path="/book/:categorySlug" element={<CategoryPage />} />
        <Route path="/team" element={<Team />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      {/* Footer */}
      <div className="container">
        <footer className="py-3 my-4">
          <ul className="nav justify-content-center border-bottom pb-3 mb-3">
            <li className="nav-item">
              <NavLink to="/" className="nav-link px-2 footer-link">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/book" className="nav-link px-2 footer-link">
                Book
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/team" className="nav-link px-2 footer-link">
                Team
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/contact" className="nav-link px-2 footer-link">
                Contact
              </NavLink>
            </li>
          </ul>
          <p className="text-center text-body-secondary">
            © 2025 Bookstore, Inc
          </p>
        </footer>
      </div>
    </>
  );
}

export default App;