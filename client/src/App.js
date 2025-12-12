import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useNavigate,
} from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import Transaction from "./pages/transaction";
import Code from "./pages/Code";
import Footer from "./pages/Footer";
import History from "./pages/History";

import "bootstrap/dist/css/bootstrap.min.css";
import {
  Navbar,
  Nav,
  Container,
  NavDropdown,
  Button,
} from "react-bootstrap";
import "./App.css";

// A tiny wrapper component so we can use useNavigate inside App
function AppWithRouter() {
  const navigate = useNavigate();          // now safe – inside Router context
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/", { state: { fromLogout: true }, replace: true });
  };

  return (
    <>
      <Navbar bg="dark" variant="dark" expand="md" sticky="top" className="shadow-sm">
        <Container>
          <Navbar.Brand as={Link} to="/" className="fw-bold">
            PAY GATE WALLET
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="navbar-nav" />
          <Navbar.Collapse id="navbar-nav">
            <Nav className="ms-auto d-flex align-items-center gap-3">
              {user ? (
                <>
                  <Nav.Link as={Link} to="/transaction" className="text-white fw-semibold">
                    Home
                  </Nav.Link>
                  <Nav.Link as={Link} to="/history" className="text-white fw-semibold">
                    History
                  </Nav.Link>
                  <Nav.Link as={Link} to="/code" className="text-white fw-semibold">
                    Profile
                  </Nav.Link>

                  <NavDropdown
                    title={
                      <span className="text-white">
                        <i className="bi bi-person-circle me-2"></i>
                        {user.email}
                      </span>
                    }
                    id="user-dropdown"
                    align="end"
                  >
                    <NavDropdown.Item onClick={handleLogout}>
                      Logout
                    </NavDropdown.Item>
                  </NavDropdown>
                </>
              ) : (
                <>
                  <Button variant="outline-light" as={Link} to="/login">
                    Login
                  </Button>
                  <Button variant="light" as={Link} to="/signup" className="ms-2">
                    Sign Up
                  </Button>
                </>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/transaction" element={<Transaction />} />
        <Route path="/code" element={<Code />} />
        <Route path="/history" element={<History />} />
      </Routes>

      <Footer />
    </>
  );
}

// Main App component – only wraps with Router
export default function App() {
  return (
    <Router>
      <AppWithRouter />
    </Router>
  );
}