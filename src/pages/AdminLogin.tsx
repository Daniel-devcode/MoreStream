import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, Lock, User } from 'lucide-react';
import Logo from '../components/Logo';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Unique hardcoded admin login
    if (username === 'admin' && password === 'admin123') {
      localStorage.setItem('isAdmin', 'true');
      navigate('/admin/dashboard');
    } else {
      setError('Credenciais incorretas. Tente novamente.');
    }
  };

  return (
    <div className="min-h-screen bg-bg-base flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md glass-panel p-8 rounded-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 via-orange-500 to-red-600" />
        
        <div className="flex flex-col items-center mb-8">
          <Logo size="lg" />
          <div className="flex items-center gap-2 mt-4 text-brand">
            <ShieldAlert size={24} />
            <h1 className="text-2xl font-bold tracking-tight">Acesso Restrito</h1>
          </div>
          <p className="text-text-secondary mt-2 text-center text-sm">
            Área exclusiva para administradores.
          </p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-3 rounded-lg text-sm mb-6 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-text-secondary mb-1 block">Usuário</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary w-5 h-5" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-black/20 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:border-brand transition-colors"
                placeholder="Nome de usuário"
                required
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-text-secondary mb-1 block">Senha</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary w-5 h-5" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-black/20 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:border-brand transition-colors"
                placeholder="Sua senha secreta"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-brand hover:bg-red-700 text-white font-medium py-3 rounded-xl transition-colors mt-6 flex items-center justify-center gap-2"
          >
            Entrar no Painel <ShieldAlert size={18} />
          </button>
        </form>
      </div>
    </div>
  );
}
