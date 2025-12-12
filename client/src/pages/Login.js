import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';

export default function Login({ setUser }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Check if user came from logout
  const fromLogout = location.state?.fromLogout;

  useEffect(() => {
    if (fromLogout) {
      setErrorMessage(''); // Clear any old errors
      // Optional: show a toast-like message
      // You can enhance this with a toast later
    }
  }, [fromLogout]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setLoading(true);

    try {
      const res = await axios.post('http://localhost:5000/api/login', { email, password });

      const { upi_id, balance, name } = res.data;

      const userData = { email, upi_id, balance, name };

      // Save user
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);

      // Redirect logic: if came from logout → go to Home, else go to previous page or transaction
      if (fromLogout) {
        navigate('/', { replace: true });
      } else {
        const redirectTo = location.state?.from?.pathname || '/transaction';
        navigate(redirectTo, { replace: true });
      }
    } catch (err) {
      const msg = err?.response?.data?.message || 'Login failed. Please try again.';
      setErrorMessage(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center min-vh-100"
      style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
    >
      <div className="row w-100 d-flex justify-content-center">
        <div className="col-11 col-sm-8 col-md-5 col-lg-4">
          <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
            <div className="card-body p-5">
              <h2 className="text-center mb-2 fw-bold text-dark">
                {fromLogout ? "Welcome Back!" : "Login to PayGate"}
              </h2>
              {fromLogout && (
                <div className="alert alert-success text-center mb-4 py-2">
                  You have been logged out successfully. Please login again.
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label fw-semibold">Email</label>
                  <input
                    type="email"
                    id="email"
                    className="form-control form-control-lg rounded-3"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={loading}
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="password" className="form-label fw-semibold">Password</label>
                  <input
                    type="password"
                    id="password"
                    className="form-control form-control-lg rounded-3"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    disabled={loading}
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-dark btn-lg w-100 rounded-3 fw-semibold"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                      Logging in...
                    </>
                  ) : (
                    'Login'
                  )}
                </button>

                {errorMessage && (
                  <div className="alert alert-danger mt-4 text-center rounded-3">
                    {errorMessage}
                  </div>
                )}
              </form>

              <p className="mt-4 text-center text-muted">
                Don't have an account?{' '}
                <Link to="/signup" className="text-decoration-none fw-bold text-primary">
                  Sign Up
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}