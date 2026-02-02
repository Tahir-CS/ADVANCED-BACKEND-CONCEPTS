
import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';

const API_URL = "http://localhost:3000";

function App() {
  // Simple State Management for Speed
  const [token, setToken] = useState(localStorage.getItem('token'));

  const setAuth = (token) => {
    localStorage.setItem('token', token);
    setToken(token);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={!token ? <Auth setAuth={setAuth} type="login" /> : <Navigate to="/dashboard" />} />
        <Route path="/register" element={!token ? <Auth setAuth={setAuth} type="register" /> : <Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={token ? <Dashboard token={token} logout={logout} /> : <Navigate to="/login" />} />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

// --- COMPONENT: AUTH FORM (Login/Register) ---
const Auth = ({ setAuth, type }) => {
  const [inputs, setInputs] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const endpoint = type === "login" ? "/auth/login" : "/auth/register";
      const body = type === "login" ? { email: inputs.email, password: inputs.password } 
                                    : inputs;

      const response = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });

      const data = await response.json();
      
      if (response.ok) {
        setAuth(data.token);
      } else {
        alert(data.message || "Error");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  return (
    <div className="container">
      <h1>{type === "login" ? "SYSTEM LOGIN" : "NEW USER"}</h1>
      <form onSubmit={handleSubmit}>
        {type === "register" && (
          <input 
            type="text" placeholder="Username" 
            onChange={e => setInputs({...inputs, name: e.target.value})} 
          />
        )}
        <input 
          type="email" placeholder="Email" 
          onChange={e => setInputs({...inputs, email: e.target.value})} 
        />
        <input 
          type="password" placeholder="Password" 
          onChange={e => setInputs({...inputs, password: e.target.value})} 
        />
        <button>{type === "login" ? "ENTER SYSTEM" : "INITIALIZE"}</button>
      </form>
      <span className="link" onClick={() => navigate(type === "login" ? "/register" : "/login")}> 
        {type === "login" ? "Need Access? Register" : "Have Access? Login"}
      </span>
    </div>
  );
};

// --- COMPONENT: DASHBOARD (Protected) ---
const Dashboard = ({ token, logout }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // FETCH DATA ON LOAD
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch(`${API_URL}/api/users`, {
          method: "GET",
          headers: { token: token } // SENDING THE TOKEN!
        });
        
        if(response.status === 403) {
            logout(); // Kick user out if token invalid
        }
        
        const data = await response.json();
        setUsers(data);
        setLoading(false);
      } catch (err) {
        console.error(err);
      }
    };
    fetchUsers();
  }, [token]);

  return (
    <div className="container" style={{maxWidth: "600px"}}>
      <h1>MAINFRAME ACCESS</h1>
      <p style={{color: "#00f2ff"}}>Authentication Verified</p>
      
      <div style={{maxHeight: "300px", overflowY: "auto"}}>
        {loading ? <p>Decrypting Data...</p> : users.map(user => (
          <div key={user.id} className="user-card">
            <strong>ID: {user.id} // {user.name}</strong><br/>
            <small>{user.email}</small>
          </div>
        ))}
      </div>
      
      <button onClick={logout} style={{background: "#ff0055"}}>TERMINATE SESSION</button>
    </div>
  );
};

export default App;
