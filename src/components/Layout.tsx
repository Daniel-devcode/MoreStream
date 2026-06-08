import { Outlet, Link, useLocation } from 'react-router-dom';
import { Home, Search, Heart, User, Film, Tv, Menu, Bell, Settings as SettingsIcon, X, Clock } from 'lucide-react';
import Logo from './Logo';
import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import Footer from './Footer';

export default function Layout() {
  const location = useLocation();
  const [userInitial, setUserInitial] = useState('');
  const [avatar, setAvatar] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { data, error } = await supabase.auth.getUser();
        if (error) {
          console.warn("Auth error:", error.message);
          if (error.message.toLowerCase().includes('refresh token')) {
             await supabase.auth.signOut().catch(() => {});
          }
          setIsAuthenticated(false);
          setUserInitial('');
          setAvatar(null);
          return;
        }
        const user = data?.user;
        if (user) {
          setIsAuthenticated(true);
          let name = user.user_metadata?.name || user.email?.split('@')[0] || 'U';
          setUserInitial(name.charAt(0).toUpperCase());
          setAvatar(user.user_metadata?.avatar || null);
        } else {
          setIsAuthenticated(false);
          setUserInitial('');
          setAvatar(null);
        }
      } catch (err) {
        console.warn("Supabase auth exception:", err);
        setIsAuthenticated(false);
        setUserInitial('');
        setAvatar(null);
      }
    };
    fetchUser();
    
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setIsAuthenticated(true);
        let name = session.user.user_metadata?.name || session.user.email?.split('@')[0] || 'U';
        setUserInitial(name.charAt(0).toUpperCase());
        setAvatar(session.user.user_metadata?.avatar || null);
      } else {
        setIsAuthenticated(false);
        setUserInitial('');
        setAvatar(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const AvatarIcon = ({ className }: { className?: string }) => (
    <div className={`flex items-center justify-center rounded-full text-white font-medium text-sm overflow-hidden shrink-0 aspect-square ${className || ''} ${isAuthenticated ? 'bg-[#645fc6]' : 'bg-white/10'}`}>
      {isAuthenticated ? (
        avatar ? (
          <img src={avatar} alt="User Avatar" className="w-full h-full object-cover" />
        ) : (
          userInitial
        )
      ) : (
        <User size={className?.includes('w-6') ? 16 : 20} className="text-text-secondary" />
      )}
    </div>
  );

  const navItems = [
    { icon: AvatarIcon, label: 'Perfil', path: isAuthenticated ? '/profile' : '/login' },
    { icon: Home, label: 'Início', path: '/' },
    { icon: Search, label: 'Pesquisa', path: '/search' },
    { icon: SettingsIcon, label: 'Configurações', path: isAuthenticated ? '/settings' : '/signup' },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row pb-16 md:pb-0">
      {/* Mobile Top Header */}
      <header className="md:hidden flex items-center justify-between p-4 glass-panel sticky top-0 z-50">
        {/* Spacer to balance the right menu button */}
        <div className="w-10 h-10" />

        {/* Centered App Logo with Icon and Title */}
        <Link to="/" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 z-10">
          {/* Subtle logo icon */}
          <div className="w-6 h-6 flex items-center justify-center relative drop-shadow-[0_0_10px_rgba(225,29,72,0.4)]">
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              <defs>
                <linearGradient id="topGHeader" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ff0022" />
                  <stop offset="60%" stopColor="#a30015" />
                  <stop offset="100%" stopColor="#4d000a" />
                </linearGradient>
                <linearGradient id="botGHeader" x1="100%" y1="0%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#ff0022" />
                  <stop offset="60%" stopColor="#a30015" />
                  <stop offset="100%" stopColor="#4d000a" />
                </linearGradient>
              </defs>
              <path d="M 85 15 L 45 15 C 20 15 10 30 10 50 C 10 65 18 72 32 75 C 22 62 25 45 42 38 L 65 38 Z" fill="url(#topGHeader)" />
              <path d="M 15 85 L 55 85 C 80 85 90 70 90 50 C 90 35 82 28 68 25 C 78 38 75 55 58 62 L 35 62 Z" fill="url(#botGHeader)" />
            </svg>
          </div>
          <span className="font-sans font-bold text-base tracking-[0.05em] select-none whitespace-nowrap">
            <span className="text-white/95">More</span>
            <span className="text-brand">Stream</span>
          </span>
        </Link>

        <button 
          className="p-2 text-text-secondary hover:text-white z-10"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[72px] z-40 bg-black/95 backdrop-blur-md pb-20 overflow-y-auto">
          <div className="flex flex-col p-6 space-y-6 text-lg font-medium">
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-4 text-white hover:text-brand transition-colors">
              <Home className="w-6 h-6" /> Início
            </Link>
            <Link to="/search" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-4 text-white hover:text-brand transition-colors">
              <Search className="w-6 h-6" /> Pesquisar
            </Link>
            <Link to={isAuthenticated ? "/profile" : "/login"} onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-4 text-white hover:text-brand transition-colors">
              <User className="w-6 h-6" /> Meu Perfil
            </Link>
            <Link to="/history" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-4 text-white hover:text-brand transition-colors">
              <Clock className="w-6 h-6" /> Histórico de Exibição
            </Link>
            <Link to={isAuthenticated ? "/settings" : "/signup"} onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-4 text-white hover:text-brand transition-colors">
              <SettingsIcon className="w-6 h-6" /> Configurações
            </Link>
          </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-20 lg:w-64 fixed h-full glass-panel z-50 transition-all duration-300">
        <div className="p-6 hidden lg:flex items-center justify-start">
          <Link to="/">
            <Logo size="md" />
          </Link>
        </div>
        
        <nav className="flex-1 px-2 lg:px-4 space-y-2 lg:mt-8 pt-4 lg:pt-0">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.path !== '#' && location.pathname === item.path;
            const isAvatar = item.icon === AvatarIcon;

            return (
              <Link
                key={item.label}
                to={item.path}
                className={`flex items-center justify-center lg:justify-start p-3 lg:px-4 mx-auto lg:mx-0 w-[50px] lg:w-full rounded-xl transition-all duration-200 group overflow-hidden ${
                  isActive ? 'bg-[rgba(255,59,48,0.1)] text-brand' : 'text-text-secondary hover:text-white hover:bg-white/5'
                }`}
                title={item.label}
              >
                <div className="flex items-center justify-center w-8 h-8 shrink-0">
                  <Icon className={`${isAvatar ? 'w-8 h-8' : 'w-6 h-6'} transition-transform duration-200 ${isActive ? 'scale-110' : 'group-hover:scale-110'} ${isAvatar && isActive ? 'ring-2 ring-brand ring-offset-2 ring-offset-black' : ''}`} />
                </div>
                <span className={`ml-4 font-medium hidden lg:block whitespace-nowrap ${isActive ? 'text-brand' : 'text-text-secondary group-hover:text-white'}`}>
                  {item.label}
                 </span>
              </Link>
            )
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 md:ml-20 lg:ml-64 relative min-h-screen flex flex-col justify-between overflow-x-hidden">
        <div className="flex-grow">
          <Outlet />
        </div>
        <Footer />
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 w-full glass-panel flex justify-around items-center p-2 rounded-t-2xl z-50">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.path !== '#' && location.pathname === item.path;
          const isAvatar = item.icon === AvatarIcon;
          
          return (
            <Link
              key={item.label}
              to={item.path}
              className={`flex flex-col items-center justify-center w-16 h-14 rounded-xl transition-colors ${
                isActive ? 'text-brand bg-[rgba(255,59,48,0.1)]' : 'text-text-secondary'
              }`}
            >
              <div className="flex items-center justify-center w-6 h-6 mb-1">
                <Icon className={`${isAvatar ? 'w-7 h-7' : 'w-5 h-5'} transition-transform duration-200 ${isActive ? 'scale-110' : ''}`} />
              </div>
              <span className="text-[9px] font-medium tracking-wide">{item.label}</span>
            </Link>
          )
        })}
      </nav>
    </div>
  );
}
