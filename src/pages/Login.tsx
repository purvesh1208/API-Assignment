import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface LoginProps {
  setUser: (user: any) => void;
}

export const Login: React.FC<LoginProps> = ({ setUser }) => {
  const [email, setEmail] = useState('nemadepurvesh12@gmail.com');
  const [password, setPassword] = useState('***');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      const userData = {
        name: 'Purvesh Nemade',
        email: email,
        role: 'Admin',
      };
      localStorage.setItem('token', 'secure_mock_token');
      setUser(userData);
      setLoading(false);
      navigate('/dashboard', { replace: true });
    }, 1000);
  };

  return (
    <div className="login-screen">
      <div className="login-card">
        <div className="login-logo">D</div>
        <h1 className="login-title">Sign in to your dashboard</h1>
       
        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="input-field"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Security Password</label>
            <input
              type="password"
              className="input-field"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-primary-full" disabled={loading}>
            {loading ? 'Verifying Credentials...' : 'Sign In to Dashboard'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;