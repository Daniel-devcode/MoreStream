import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useState, FormEvent } from 'react';
import { supabase } from '../lib/supabase';
import { Eye, EyeOff, Camera, CheckCircle2, Circle, ArrowLeft } from 'lucide-react';
import Logo from '../components/Logo';

const AVATAR_PRESETS = [
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=b6e3f4',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka&backgroundColor=c0aede',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Robert&backgroundColor=d1d4f9',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Eliza&backgroundColor=ffdfbf',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Max&backgroundColor=ffd5dc',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Liliana&backgroundColor=b6e3f4',
];

export default function Signup() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);
  const [avatar, setAvatar] = useState(AVATAR_PRESETS[0]);
  const [error, setError] = useState('');

  const handleSignup = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('As senhas não coincidem');
      return;
    }

    if (password.length < 6 || !/(?=.*[A-Z])(?=.*\d)/.test(password)) {
      setError('A senha deve conter pelo menos 6 caracteres, uma letra maiúscula e um número');
      return;
    }

    setLoading(true);
    
    try {
      // Nota de Segurança: A senha NÃO é salva em texto puro. 
      // O Supabase implementa criptografia bcrypt/argon2 de forma nativa e segura no servidor
      // antes de gravar qualquer credencial no banco de dados. 
      // O envio via HTTPS protege a senha em trânsito.
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            name: name,
            avatar: avatar,
          }
        }
      });
      
      if (error) throw error;

      if (data.session) {
        navigate('/');
      } else {
        setError('Conta criada! Verifique seu e-mail para confirmar.');
      }
    } catch (err: any) {
      console.error(err);
      if (err.message?.includes('Email not confirmed') || err.message?.includes('verificação')) {
        setError('E-mail não confirmado. Verifique sua caixa de entrada.');
      } else {
        setError(err.message || 'Erro ao criar conta. Tente novamente.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    setError('');
    setLoading(true);
    
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin,
          queryParams: {
            access_type: 'offline',
            prompt: 'consent',
          }
        }
      });
      
      if (error) throw error;
      
    } catch (err: any) {
      console.error(err);
      setError('Erro ao criar conta com Google. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg-base relative overflow-hidden py-10">
      <Link 
        to="/" 
        className="absolute top-6 left-6 z-20 flex items-center gap-2 text-text-secondary hover:text-white transition-colors p-2 rounded-full hover:bg-white/5"
        title="Voltar para a página inicial"
      >
        <ArrowLeft size={20} />
      </Link>
      
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-brand/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/3 left-1/4 w-96 h-96 bg-blue-900/20 rounded-full blur-[100px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md p-8 glass-panel rounded-3xl relative z-10 mx-4"
      >
        <div className="flex justify-center mb-8">
          <Logo size="lg" />
        </div>
        
        <h2 className="text-3xl font-serif font-bold text-center mb-8">Criar conta MoreStream</h2>
        
        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-sm text-center">
            {error}
          </div>
        )}

        <form className="space-y-4" onSubmit={handleSignup}>
          
          <div className="flex flex-col items-center mb-6">
            <span className="block text-xs uppercase tracking-wider text-text-secondary mb-3">Escolha seu Avatar</span>
            <div className="flex space-x-3 overflow-x-auto w-full pb-2 px-2 justify-start sm:justify-center disable-scrollbar">
              {AVATAR_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAvatar(preset)}
                  className={`w-14 h-14 rounded-full min-w-[56px] border-2 transition-all duration-200 ${
                    avatar === preset ? 'border-brand scale-110 shadow-[0_0_15px_rgba(225,29,72,0.5)]' : 'border-transparent hover:border-white/50 opacity-50 hover:opacity-100'
                  }`}
                >
                  <img src={preset} alt="Avatar option" className="w-full h-full rounded-full" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-text-secondary mb-2">Nome Completo</label>
            <input 
              required
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand transition-colors"
              placeholder="Ex: João Silva"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-text-secondary mb-2">E-mail</label>
            <input 
              required
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand transition-colors"
              placeholder="seu@exemplo.com"
            />
            {email.length > 0 && !email.includes('@') && (
              <div className="flex flex-wrap gap-2 mt-2">
                {['@gmail.com', '@hotmail.com', '@outlook.com', '@yahoo.com.br'].map(domain => (
                  <button
                    key={domain}
                    type="button"
                    onClick={() => setEmail(email + domain)}
                    className="text-xs py-1 px-2 rounded-md bg-white/5 border border-white/10 text-text-secondary hover:text-white hover:bg-white/10 transition-colors"
                  >
                    {domain}
                  </button>
                ))}
              </div>
            )}
          </div>
          
          <div>
            <label className="block text-xs uppercase tracking-wider text-text-secondary mb-2">Senha</label>
            <div className="relative">
              <input 
                required
                type={showPassword ? "text" : "password"} 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setIsPasswordFocused(true)}
                onBlur={() => setIsPasswordFocused(false)}
                className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 pr-12 text-white focus:outline-none focus:border-brand transition-colors"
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
            <label className="block text-xs uppercase tracking-wider text-text-secondary mb-2">Confirmar Senha</label>
            <div className="relative">
              <input 
                required
                type={showConfirmPassword ? "text" : "password"} 
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 pr-12 text-white focus:outline-none focus:border-brand transition-colors"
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
            className="w-full bg-brand text-white font-semibold py-3.5 rounded-xl hover:bg-brand/90 transition-all active:scale-[0.98] mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Criando conta...' : 'Criar Conta'}
          </button>
        </form>

        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 h-px bg-white/10"></div>
          <span className="text-xs text-text-secondary uppercase tracking-widest">Ou</span>
          <div className="flex-1 h-px bg-white/10"></div>
        </div>

        <button 
          onClick={handleGoogleSignup}
          disabled={loading}
          className="w-full bg-white/5 border border-white/10 text-white font-semibold py-3.5 rounded-xl hover:bg-white/10 transition-all active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-50"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          Cadastrar com Google
        </button>
        
        <p className="mt-6 text-center text-sm text-text-secondary">
          Já tem uma conta?{' '}
          <Link to="/login" className="text-white hover:underline font-medium">Entrar agora</Link>
        </p>
      </motion.div>
    </div>
  );
}
