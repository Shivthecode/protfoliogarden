import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Yahan apna secret password set karein
    if (password === 'shivansh_secret_2027') {
      localStorage.setItem('isAdmin', 'true');
      navigate('/dashboard');
    } else {
      setError(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#050806] flex items-center justify-center px-6">
      <form onSubmit={handleLogin} className="bg-white/[0.02] border border-white/5 p-8 rounded-2xl max-w-md w-full flex flex-col gap-5 backdrop-blur-xl">
        <h2 className="text-2xl font-bold text-white text-center">Admin <span className="text-green-500">Portal</span> 🌱</h2>
        <p className="text-gray-400 text-xs text-center">Only for the master gardener.</p>
        
        <div className="flex flex-col gap-2">
          <label className="text-sm text-gray-300">Secret Password</label>
          <input 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-[#050806]/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-green-500"
            placeholder="Enter password..."
          />
          {error && <span className="text-red-500 text-xs">Galat password hai bhai!</span>}
        </div>

        <button type="submit" className="w-full bg-green-600 hover:bg-green-500 text-white font-medium py-3 rounded-xl transition-all">
          Unlock Dashboard
        </button>
      </form>
    </div>
  );
};

export default Login;