import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Login({ setUser }) { 
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const DEFAULT_USER = "admin1@gmail.com";
  const DEFAULT_PASS = "1234";

  const handleLogin = (e) => {
  e.preventDefault();
  
  if (username === DEFAULT_USER && password === DEFAULT_PASS) {
    alert("Login Successful!");
    
    if (setUser) {
      setUser({ email: username, name: "Admin User" });
    }
    
    navigate("/home");
  } else {
    alert("Invalid Username or Password.");
  }
};

  return (
    <div className="login-page-wrapper">
      <div className="login-card">
        <h2 style={{ color: 'var(--primary-blue)' }}>Login</h2>
        <form onSubmit={handleLogin}>
          <div className="input-group">
            <input 
              type="text" 
              placeholder="Username" 
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
              required 
            />
          </div>
          <div className="input-group">
            <input 
              type="password" 
              placeholder="Password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
            />
          </div>
          <button type="submit" className="login-btn">Login</button>
        </form>
      </div>
    </div>
  );
}

export default Login;