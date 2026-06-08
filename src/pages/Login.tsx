import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useState, FormEvent, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Eye, EyeOff, ArrowLeft, X } from 'lucide-react';
import Logo from '../components/Logo';

export default function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isResettingPassword, setIsResettingPassword] = useState(false);
  const [resetEmailSent, setResetEmailSent] = useState(false);
  
  const [showEmailHistory, setShowEmailHistory] = useState(false);
  const [emailHistory, setEmailHistory] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem('login_email_history');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const saveEmailToHistory = (newEmail: string) => {
    const trimmed = newEmail.trim().toLowerCase();
    if (trimmed) {
      const updated = [trimmed, ...emailHistory.filter(e => e !== trimmed)].slice(0, 5);
      setEmailHistory(updated);
      localStorage.setItem('login_email_history', JSON.stringify(updated));
    }
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    
    // Check if it's the admin hardcoded login
    if (email.trim().toLowerCase() === 'admin' && password === 'admin123') {
      localStorage.setItem('isAdmin', 'true');
      navigate('/admin/dashboard');
      return;
    }
    
    setLoading(true);
    
    try {
      // Nota de Segurança: A verificação de senha ocorre no backend do Supabase,
      // que valida contra o hash bcrypt/argon2 salvo no banco de dados. 
      // As credenciais são protegidas em trânsito pela camada TLS (HTTPS).
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;
      
      saveEmailToHistory(email);
      navigate('/');
    } catch (err: any) {
      console.error(err);
      if (err.message === 'Email not confirmed') {
        setError('Por favor, verifique seu e-mail ou vá no painel do Supabase -> Authentication -> Providers -> Email e desmarque "Confirm email".');
      } else {
        setError('E-mail ou senha inválidos.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    setLoading(true);
    
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin
        }
      });
      
      if (error) throw error;
      
    } catch (err: any) {
      console.error(err);
      setError('Erro ao entrar com Google. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError('Por favor, informe seu e-mail.');
      return;
    }
    
    setError('');
    setLoading(true);
    
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/update-password`,
      });
      
      if (error) throw error;
      
      setResetEmailSent(true);
    } catch (err: any) {
      console.error(err);
      setError('Erro ao enviar e-mail de recuperação. Verifique se o e-mail está correto e tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg-base relative overflow-hidden">
      <Link 
        to="/" 
        className="absolute top-6 left-6 z-20 flex items-center gap-2 text-text-secondary hover:text-white transition-colors p-2 rounded-full hover:bg-white/5"
        title="Voltar para a página inicial"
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
        
        {isResettingPassword ? (
          <>
            <h2 className="text-3xl font-serif font-bold text-center mb-8">Recuperar Senha</h2>
            
            {error && (
              <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-sm text-center">
                {error}
              </div>
            )}

            {resetEmailSent ? (
              <div className="text-center space-y-6">
                <div className="w-16 h-16 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-text-secondary text-sm">
                  Um link para redefinir sua senha foi enviado para <strong className="text-white">{email}</strong>.
                  Verifique sua caixa de entrada e a pasta de spam.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setIsResettingPassword(false);
                    setResetEmailSent(false);
                  }}
                  className="w-full bg-white/5 border border-white/10 text-white font-semibold py-3.5 rounded-xl hover:bg-white/10 transition-all active:scale-[0.98]"
                >
                  Voltar para o login
                </button>
              </div>
            ) : (
              <form className="space-y-5" onSubmit={handleResetPassword}>
                <p className="text-sm text-text-secondary text-center mb-6">
                  Informe o seu endereço de e-mail e enviaremos um link para você redefinir sua senha.
                </p>
                
                <div>
                  <label className="block text-xs uppercase tracking-wider text-text-secondary mb-2">Endereço de E-mail</label>
                  <input 
                    required
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors"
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
                
                <div className="pt-2 space-y-3">
                  <button 
                    type="submit" 
                    disabled={loading || !email}
                    className="w-full bg-brand text-white font-semibold py-3.5 rounded-xl hover:bg-brand/90 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Enviando...' : 'Enviar link de recuperação'}
                  </button>
                  
                  <button 
                    type="button" 
                    disabled={loading}
                    onClick={() => {
                      setIsResettingPassword(false);
                      setError('');
                    }}
                    className="w-full bg-transparent text-text-secondary font-semibold py-3.5 rounded-xl hover:text-white transition-all"
                  >
                    Voltar
                  </button>
                </div>
              </form>
            )}
          </>
        ) : (
          <>
            <h2 className="text-3xl font-serif font-bold text-center mb-8">Bem-vindo de volta</h2>
            
            {error && (
              <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-sm text-center">
                {error}
              </div>
            )}

            <form className="space-y-5" onSubmit={handleLogin}>
              <div>
                <label className="block text-xs uppercase tracking-wider text-text-secondary mb-2">Endereço de E-mail</label>
                <div className="relative">
                  <input 
                    required
                    type="text" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={() => setShowEmailHistory(true)}
                    onBlur={() => setTimeout(() => setShowEmailHistory(false), 200)}
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors relative z-10"
                    placeholder="seu@exemplo.com ou admin"
                  />
                  {showEmailHistory && emailHistory.length > 0 && !email && (
                    <div className="absolute top-full left-0 w-full mt-2 bg-[#1a1a1a] border border-white/10 rounded-xl shadow-2xl overflow-hidden backdrop-blur-xl z-50">
                      <div className="text-xs uppercase tracking-wider text-text-secondary px-4 py-2 border-b border-white/5 bg-black/20">
                        Entradas Recentes
                      </div>
                      {emailHistory.map(histEmail => (
                        <div
                          key={histEmail}
                          className="px-4 py-3 cursor-pointer hover:bg-white/10 text-sm flex justify-between items-center group transition-colors"
                          onClick={() => setEmail(histEmail)}
                        >
                          <span className="text-white font-medium">{histEmail}</span>
                          <button 
                            type="button"
                            className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-white/20 rounded-md transition-all text-text-secondary hover:text-white"
                            onClick={(e) => {
                              e.stopPropagation();
                              const updated = emailHistory.filter(e => e !== histEmail);
                              setEmailHistory(updated);
                              localStorage.setItem('login_email_history', JSON.stringify(updated));
                            }}
                          >
                             <X size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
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
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-xs uppercase tracking-wider text-text-secondary">Senha</label>
                  <button type="button" onClick={() => { setIsResettingPassword(true); setError(''); }} className="text-xs text-brand hover:underline">Esqueceu a senha?</button>
                </div>
                <div className="relative">
                  <input 
                    required
                    type={showPassword ? "text" : "password"} 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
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
              </div>
              
              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-brand text-white font-semibold py-3.5 rounded-xl hover:bg-brand/90 transition-all active:scale-[0.98] mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Entrando...' : 'Entrar'}
              </button>
            </form>

            <div className="flex items-center gap-4 my-6">
              <div className="flex-1 h-px bg-white/10"></div>
              <span className="text-xs text-text-secondary uppercase tracking-widest">Ou</span>
              <div className="flex-1 h-px bg-white/10"></div>
            </div>

            <button 
              onClick={handleGoogleLogin}
              disabled={loading}
              className="w-full bg-white/5 border border-white/10 text-white font-semibold py-3.5 rounded-xl hover:bg-white/10 transition-all active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-50"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Entrar com Google
            </button>
            
            <p className="mt-8 text-center text-sm text-text-secondary">
              Novo no MoreStream?{' '}
              <Link to="/signup" className="text-white hover:underline font-medium">Criar uma conta</Link>
            </p>
          </>
        )}
      </motion.div>
    </div>
  );
}
