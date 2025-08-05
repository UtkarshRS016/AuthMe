import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    setToken(null);
  }

  return (
    <Router>
      <div className="p-4">
        <h2 className="text-xl font-bold mb-4">AuthMe</h2>
        <nav className="space-x-4 mb-4">
          {!token && (<>
          <Link to="/login" className="text-blue-500">Login</Link>
          <Link to="/register" className="text-blue-500">Register</Link>
          <Link to="/dashboard" className="text-blue-500">Dashboard</Link>
          </>)}
          {token && <button onClick={logout} className="text-red-500">
            Logout
          </button>
          }
        </nav>

        <Routes>
          <Route path="/login" element={!token ? <Login setToken={setToken} />
            : <Navigate to="/dashboard" />} />
          <Route path="/register" element={!token ? <Register /> : <Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={token ? <Dashboard /> : <Navigate to="/login" />} />
          <Route path="*" element={<Navigate to={token ? "/dashboard" : "/login"} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
