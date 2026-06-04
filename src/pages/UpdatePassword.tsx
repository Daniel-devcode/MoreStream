import { useState, FormEvent } from 'react';
import { supabase } from '../lib/supabase';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import Logo from '../components/Logo';
import { Eye, EyeOff, CheckCircle2, Circle, ArrowLeft } from 'lucide-react';

export default function UpdatePassword() {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);

  const handleUpdatePassword = async (e: FormEvent) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      setError('As senhas não coincidem');
      return;
    }

    if (password.length < 6 || !/(?=.*[A-Z])(?=.*\d)/.test(password)) {
      setError('A senha deve conter pelo menos 6 caracteres, uma letra maiúscula e um número');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const { error } = await supabase.auth.updateUser({
        password: password
      });

      if (error) throw error;

      // On successful update, redirect to login
      navigate('/login');
    } catch (err: any) {
      console.error(err);
      setError('Erro ao atualizar a senha. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg-base relative overflow-hidden">
      <Link 
        to="/login" 
        className="absolute top-6 left-6 z-20 flex items-center gap-2 text-text-secondary hover:text-white transition-colors p-2 rounded-full hover:bg-white/5"
        title="Voltar para o login"
      >
        <ArrowLeft size={20} />
      </Link>
      
      {/* Atmospheric Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-900/20 rounded-full blur-[100px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md p-8 glass-panel rounded-3xl relative z-10 mx-4"
      >
        <div className="flex justify-center mb-8">
          <Logo size="lg" />
        </div>
        
        <h2 className="text-3xl font-serif font-bold text-center mb-8">Nova Senha</h2>
        
        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-sm text-center">
            {error}
          </div>
        )}

        <form className="space-y-5" onSubmit={handleUpdatePassword}>
          <div>
            <label className="block text-xs uppercase tracking-wider text-text-secondary mb-2">Nova Senha</label>
            <div className="relative">
              <input 
                required
                type={showPassword ? "text" : "password"} 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setIsPasswordFocused(true)}
                onBlur={() => setIsPasswordFocused(false)}
                className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 pr-12 text-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-text-secondary hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            
            {isPasswordFocused && (
              <div className="mt-3 space-y-1.5 ml-1">
                <div className={`flex items-center gap-2 text-[11px] uppercase tracking-wider ${password.length >= 6 ? 'text-green-500' : 'text-text-secondary/70'}`}>
                  {password.length >= 6 ? <CheckCircle2 size={14} /> : <Circle size={14} />}
                  <span>Pelo menos 6 caracteres</span>
                </div>
                <div className={`flex items-center gap-2 text-[11px] uppercase tracking-wider ${/[A-Z]/.test(password) ? 'text-green-500' : 'text-text-secondary/70'}`}>
                  {/[A-Z]/.test(password) ? <CheckCircle2 size={14} /> : <Circle size={14} />}
                  <span>Pelo menos uma letra maiúscula</span>
                </div>
                <div className={`flex items-center gap-2 text-[11px] uppercase tracking-wider ${/\d/.test(password) ? 'text-green-500' : 'text-text-secondary/70'}`}>
                  {/\d/.test(password) ? <CheckCircle2 size={14} /> : <Circle size={14} />}
                  <span>Pelo menos um número</span>
                </div>
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-text-secondary mb-2">Confirmar Nova Senha</label>
            <div className="relative">
              <input 
                required
                type={showConfirmPassword ? "text" : "password"} 
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 pr-12 text-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-text-secondary hover:text-white transition-colors"
              >
                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>
          
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-brand text-white font-semibold py-3.5 rounded-xl hover:bg-brand/90 transition-all active:scale-[0.98] mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Atualizando...' : 'Atualizar Senha'}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
