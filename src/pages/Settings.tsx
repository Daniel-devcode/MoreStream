import { useState, useEffect } from 'react';
import { ArrowLeft, User, CreditCard, Lock, PlayCircle, Monitor, Bell, Volume2, HelpCircle, LogOut, ChevronRight, Shield, Smartphone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { CustomSelect } from '../components/CustomSelect';

export default function Settings() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('account');
  const [showMobileList, setShowMobileList] = useState(true);

  // User Profile States (dynamically synced with Supabase and localStorage)
  const [userName, setUserName] = useState('Carregando...');
  const [userEmail, setUserEmail] = useState('usuario@exemplo.com');
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);
  const [profileSuccessMsg, setProfileSuccessMsg] = useState('');

  // Password States
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [passwordStatusMsg, setPasswordStatusMsg] = useState('');
  const [passwordErrorMsg, setPasswordErrorMsg] = useState('');

  // Plan States
  const [activePlan, setActivePlan] = useState(() => localStorage.getItem('user_settings_plan') || 'Premium 4K');
  const [showPlansSelector, setShowPlansSelector] = useState(false);
  const [planSuccessMsg, setPlanSuccessMsg] = useState('');

  // Playback/Quality States
  const [autoplay, setAutoplay] = useState(() => localStorage.getItem('user_settings_autoplay') !== 'false');
  const [previews, setPreviews] = useState(() => localStorage.getItem('user_settings_previews') !== 'false');
  const [streamingQuality, setStreamingQuality] = useState(() => localStorage.getItem('user_settings_quality') || 'Automática (Recomendado)');

  // Subtitle/Audio States
  const [subtitleSize, setSubtitleSize] = useState(() => localStorage.getItem('user_settings_sub_size') || 'Médio');
  const [subtitleStyle, setSubtitleStyle] = useState(() => localStorage.getItem('user_settings_sub_style') || 'Drop Shadow');
  const [subtitleLanguage, setSubtitleLanguage] = useState(() => localStorage.getItem('user_settings_sub_lang') || 'Português (Brasil)');
  const [audioLanguage, setAudioLanguage] = useState(() => localStorage.getItem('user_settings_audio_lang') || 'Português (Brasil)');

  // Devices States
  const [devices, setDevices] = useState(() => {
    const saved = localStorage.getItem('user_settings_devices');
    if (saved) return JSON.parse(saved);
    return [
      { id: 'current', name: 'Navegador Web (Este dispositivo)', isCurrent: true, location: 'São Paulo, Brasil • Ativo agora', icon: 'Monitor' },
      { id: 'iphone', name: 'iPhone 14 Pro Max', isCurrent: false, location: 'São Paulo, Brasil • Ativo há 3 dias', icon: 'Smartphone' },
      { id: 'tv', name: 'Smart TV LG OLED', isCurrent: false, location: 'Rio de Janeiro, Brasil • Ativo há 1 semana', icon: 'Monitor' },
    ];
  });

  // Notifications States
  const [notifyPlatform, setNotifyPlatform] = useState(() => localStorage.getItem('user_settings_notif_platform') !== 'false');
  const [notifyPersonal, setNotifyPersonal] = useState(() => localStorage.getItem('user_settings_notif_personal') !== 'false');
  const [notifyPromo, setNotifyPromo] = useState(() => localStorage.getItem('user_settings_notif_promo') !== 'false');


  // Synchronizers to persistent LocalStorage
  useEffect(() => {
    localStorage.setItem('user_settings_autoplay', String(autoplay));
  }, [autoplay]);

  useEffect(() => {
    localStorage.setItem('user_settings_previews', String(previews));
  }, [previews]);

  useEffect(() => {
    localStorage.setItem('user_settings_quality', streamingQuality);
  }, [streamingQuality]);

  useEffect(() => {
    localStorage.setItem('user_settings_sub_size', subtitleSize);
  }, [subtitleSize]);

  useEffect(() => {
    localStorage.setItem('user_settings_sub_style', subtitleStyle);
  }, [subtitleStyle]);

  useEffect(() => {
    localStorage.setItem('user_settings_sub_lang', subtitleLanguage);
  }, [subtitleLanguage]);

  useEffect(() => {
    localStorage.setItem('user_settings_audio_lang', audioLanguage);
  }, [audioLanguage]);

  useEffect(() => {
    localStorage.setItem('user_settings_devices', JSON.stringify(devices));
  }, [devices]);

  useEffect(() => {
    localStorage.setItem('user_settings_notif_platform', String(notifyPlatform));
  }, [notifyPlatform]);

  useEffect(() => {
    localStorage.setItem('user_settings_notif_personal', String(notifyPersonal));
  }, [notifyPersonal]);

  useEffect(() => {
    localStorage.setItem('user_settings_notif_promo', String(notifyPromo));
  }, [notifyPromo]);

  useEffect(() => {
    localStorage.setItem('user_settings_plan', activePlan);
  }, [activePlan]);

  // Read User Metadata from Supabase
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { data, error } = await supabase.auth.getUser();
        if (error) {
           console.warn('Auth error fetching user:', error.message);
           if (error.message.toLowerCase().includes('refresh token')) {
             await supabase.auth.signOut().catch(() => {});
           }
        }
        const user = data?.user;
        if (user) {
          setUserName(user.user_metadata?.name || 'Visitante');
          setUserEmail(user.email || 'usuario@exemplo.com');
        } else {
          setUserName('Visitante');
          setUserEmail('usuario@exemplo.com');
        }
      } catch (err) {
        console.error('Error fetching user info:', err);
        setUserName('Visitante');
        setUserEmail('usuario@exemplo.com');
      }
    };
    fetchUser();
  }, []);

  const handleUpdateProfile = async () => {
    setIsUpdatingProfile(true);
    setProfileSuccessMsg('');
    try {
      const { error } = await supabase.auth.updateUser({
        data: {
          name: userName,
        }
      });
      if (error) throw error;
      setProfileSuccessMsg('Perfil atualizado com sucesso!');
      setTimeout(() => setProfileSuccessMsg(''), 5000);
    } catch (err: any) {
      console.error('Error updating profile:', err);
      setProfileSuccessMsg('Erro ao atualizar: ' + err.message);
    } finally {
      setIsUpdatingProfile(false);
    }
  };

  const handleChangePassword = async () => {
    setPasswordStatusMsg('');
    setPasswordErrorMsg('');
    if (!newPassword || newPassword.length < 6) {
      setPasswordErrorMsg('A senha deve ter no mínimo 6 caracteres.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordErrorMsg('As senhas não coincidem.');
      return;
    }
    setIsChangingPassword(true);
    try {
      const { error } = await supabase.auth.updateUser({
        password: newPassword
      });
      if (error) throw error;
      setPasswordStatusMsg('Senha alterada com sucesso!');
      setNewPassword('');
      setConfirmPassword('');
      setTimeout(() => setPasswordStatusMsg(''), 5000);
    } catch (err: any) {
      console.error('Error changing password:', err);
      setPasswordErrorMsg('Erro ao alterar senha: ' + err.message);
    } finally {
      setIsChangingPassword(false);
    }
  };

  // Messages State
  const [deviceMsg, setDeviceMsg] = useState('');

  const handleDisconnectDevice = (id: string) => {
    const updated = devices.filter(d => d.id !== id);
    setDevices(updated);
    setDeviceMsg('Dispositivo desconectado com sucesso.');
    setTimeout(() => setDeviceMsg(''), 3000);
  };

  const handleDisconnectAll = async () => {
    try {
      const { error } = await supabase.auth.signOut({ scope: 'others' });
      if (error) {
        console.warn('Erro ao desconectar outros dispositivos no Supabase:', error.message);
      }
    } catch (err) {
      console.warn('Exception ao desconectar:', err);
    }
    const updated = devices.filter(d => d.isCurrent);
    setDevices(updated);
    setDeviceMsg('Todos os outros dispositivos foram desconectados.');
    setTimeout(() => setDeviceMsg(''), 3000);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  const tabs = [
    { id: 'account', label: 'Conta e Segurança', icon: User },
    { id: 'subscription', label: 'Assinatura e Faturamento', icon: CreditCard },
    { id: 'playback', label: 'Reprodução e Qualidade', icon: PlayCircle },
    { id: 'audio', label: 'Áudio e Legendas', icon: Volume2 },
    { id: 'devices', label: 'Meus Dispositivos', icon: Smartphone },
    { id: 'notifications', label: 'Notificações', icon: Bell },
  ];

  return (
    <div className="p-6 md:p-8 lg:p-12 max-w-7xl mx-auto min-h-screen pb-24 md:pb-12">
      <div className="relative flex flex-col items-center justify-center mb-10 w-full min-h-[48px]">
        <button 
          onClick={() => {
            if (!showMobileList) {
              setShowMobileList(true);
            } else {
              navigate(-1);
            }
          }}
          className="absolute left-0 top-0 p-2 rounded-full hover:bg-white/10 transition-colors text-text-secondary hover:text-white lg:hidden"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-3xl font-serif font-bold text-center">
          Configurações
        </h1>
        {!showMobileList && (
          <span className="lg:hidden text-lg text-white/80 mt-1 font-sans font-medium text-center">
            {activeTab === 'help' ? 'Central de Ajuda' : tabs.find(t => t.id === activeTab)?.label}
          </span>
        )}
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Navigation Sidebar */}
        <aside className={`w-full lg:w-72 shrink-0 ${!showMobileList ? 'hidden lg:block' : ''}`}>
          <nav className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setShowMobileList(false);
                  }}
                  className={`w-full flex items-center justify-between p-4 rounded-xl transition-all ${
                    isActive 
                      ? 'bg-brand/10 text-brand font-medium' 
                      : 'text-text-secondary hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5" />
                    <span>{tab.label}</span>
                  </div>
                  {isActive && <ChevronRight className="w-4 h-4 hidden lg:block" />}
                </button>
              );
            })}
          </nav>
          
          <div className="mt-8 pt-8 border-t border-white/10 space-y-1">
            <button 
              onClick={() => {
                setActiveTab('help');
                setShowMobileList(false);
              }}
              className={`w-full flex items-center gap-3 p-4 rounded-xl transition-all ${
                activeTab === 'help'
                  ? 'bg-brand/10 text-brand font-medium'
                  : 'text-text-secondary hover:bg-white/5 hover:text-white'
              }`}
            >
              <HelpCircle className="w-5 h-5" />
              <span>Central de Ajuda</span>
            </button>
            <button 
              onClick={handleLogout}
              className="w-full flex items-center gap-3 p-4 rounded-xl text-red-500 hover:bg-red-500/10 transition-all font-medium"
            >
              <LogOut className="w-5 h-5" />
              <span>Sair da conta</span>
            </button>
          </div>
        </aside>

        {/* Content Area */}
        <main className={`flex-1 glass-panel rounded-3xl p-6 lg:p-10 ${showMobileList ? 'hidden lg:block' : ''}`}>
          {activeTab === 'account' && (
            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="space-y-4">
                <h2 className="text-xl font-medium border-b border-white/10 pb-4">Detalhes do Perfil</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-text-secondary mb-2">Nome Completo</label>
                    <input 
                      type="text" 
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand transition-colors" 
                      value={userName} 
                      onChange={(e) => setUserName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-text-secondary mb-2">Email</label>
                    <input 
                      type="email" 
                      readOnly 
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-text-secondary focus:outline-none cursor-not-allowed" 
                      value={userEmail} 
                    />
                  </div>
                </div>

                {profileSuccessMsg && (
                  <p className={`text-sm ${profileSuccessMsg.includes('Erro') ? 'text-red-500' : 'text-emerald-500'}`}>{profileSuccessMsg}</p>
                )}

                <button 
                  onClick={handleUpdateProfile}
                  disabled={isUpdatingProfile}
                  className="mt-4 px-6 py-2.5 bg-brand hover:bg-brand/90 disabled:opacity-50 text-white rounded-xl font-medium transition-colors"
                >
                  {isUpdatingProfile ? 'Salvando...' : 'Atualizar perfil'}
                </button>
              </div>

              <div className="space-y-4">
                <h2 className="text-xl font-medium border-b border-white/10 pb-4">Segurança</h2>
                <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-4">
                  <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-white/5 rounded-full">
                        <Lock className="w-6 h-6 text-text-secondary" />
                      </div>
                      <div>
                        <p className="font-medium">Senha</p>
                        <p className="text-sm text-text-secondary">Última alteração recente se atualizado</p>
                      </div>
                    </div>
                    {!showPasswordForm && (
                      <button 
                        onClick={() => setShowPasswordForm(true)}
                        className="px-6 py-2 border border-white/20 hover:bg-white/10 rounded-xl transition-colors font-medium text-sm whitespace-nowrap"
                      >
                        Alterar senha
                      </button>
                    )}
                  </div>

                  {showPasswordForm && (
                    <div className="border-t border-white/5 pt-4 space-y-4 animate-in fade-in duration-300">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs uppercase tracking-wider text-text-secondary mb-2">Nova Senha</label>
                          <input 
                            type="password" 
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand transition-colors text-sm"
                            placeholder="Mínimo 6 caracteres"
                          />
                        </div>
                        <div>
                          <label className="block text-xs uppercase tracking-wider text-text-secondary mb-2">Confirmar Nova Senha</label>
                          <input 
                            type="password" 
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand transition-colors text-sm"
                            placeholder="Repita a nova senha"
                          />
                        </div>
                      </div>

                      {passwordErrorMsg && (
                        <p className="text-red-500 text-sm">{passwordErrorMsg}</p>
                      )}
                      {passwordStatusMsg && (
                        <p className="text-emerald-500 text-sm">{passwordStatusMsg}</p>
                      )}

                      <div className="flex gap-3 pt-2">
                        <button 
                          onClick={handleChangePassword}
                          disabled={isChangingPassword}
                          className="px-5 py-2.5 bg-brand hover:bg-brand/90 text-white rounded-xl font-medium transition-colors text-sm disabled:opacity-50"
                        >
                          {isChangingPassword ? 'Salvando...' : 'Salvar nova senha'}
                        </button>
                        <button 
                          onClick={() => {
                            setShowPasswordForm(false);
                            setNewPassword('');
                            setConfirmPassword('');
                            setPasswordErrorMsg('');
                            setPasswordStatusMsg('');
                          }}
                          className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl font-medium transition-colors text-sm"
                        >
                          Cancelar
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'subscription' && (() => {
            const PLANS = {
              'Premium 4K': {
                price: 'R$ 55,90',
                screens: '4 telas simultâneas',
                quality: 'Qualidade de vídeo 4K HDR',
                bg: 'from-brand/20 to-purple-900/20 border-brand/30',
                tag: 'Premium 4K',
              },
              'Standard 1080p': {
                price: 'R$ 39,90',
                screens: '2 telas simultâneas',
                quality: 'Qualidade de vídeo Full HD',
                bg: 'from-blue-900/20 to-indigo-950/20 border-blue-500/30',
                tag: 'Standard 1080p',
              },
              'Básico 720p': {
                price: 'R$ 27,90',
                screens: '1 tela por vez',
                quality: 'Qualidade de vídeo HD',
                bg: 'from-neutral-900 to-neutral-950 border-white/10',
                tag: 'Básico 720p',
              },
              'Cancelado': {
                price: 'R$ 0,00',
                screens: 'Acesso encerrado ao fim do ciclo',
                quality: 'Nenhum streaming ativo',
                bg: 'from-red-950/10 to-transparent border-red-500/20',
                tag: 'Inativo',
              }
            };
            const currentPlanDetails = PLANS[activePlan as keyof typeof PLANS] || PLANS['Premium 4K'];

            return (
              <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="space-y-4">
                  <h2 className="text-xl font-medium border-b border-white/10 pb-4">Seu Plano</h2>
                  
                  {planSuccessMsg && (
                    <p className="text-emerald-500 text-sm mb-2">{planSuccessMsg}</p>
                  )}

                  <div className={`p-6 bg-gradient-to-br ${currentPlanDetails.bg} border rounded-2xl relative overflow-hidden transition-all duration-300`}>
                    <div className="relative z-10">
                      <div className="flex justify-between items-start mb-6">
                        <div>
                          <span className="px-3 py-1 bg-brand text-white text-xs font-bold uppercase tracking-wider rounded-full inline-block mb-3">
                            {currentPlanDetails.tag}
                          </span>
                          <h3 className="text-2xl font-bold">
                            {currentPlanDetails.price} 
                            <span className="text-base font-normal text-text-secondary">/mês</span>
                          </h3>
                        </div>
                      </div>
                      <ul className="space-y-2 mb-6">
                        <li className="flex items-center gap-2 text-sm text-text-secondary">
                          <ChevronRight className="w-4 h-4 text-brand" /> {currentPlanDetails.quality}
                        </li>
                        <li className="flex items-center gap-2 text-sm text-text-secondary">
                          <ChevronRight className="w-4 h-4 text-brand" /> {currentPlanDetails.screens}
                        </li>
                        <li className="flex items-center gap-2 text-sm text-text-secondary">
                          <ChevronRight className="w-4 h-4 text-brand" /> Downloads offline ilimitados
                        </li>
                      </ul>
                      <div className="flex flex-wrap gap-4">
                        {activePlan !== 'Cancelado' ? (
                          <>
                            <button 
                              onClick={() => setShowPlansSelector(!showPlansSelector)}
                              className="px-6 py-2.5 bg-brand text-white rounded-xl font-medium transition-colors hover:bg-brand/90 text-sm"
                            >
                              {showPlansSelector ? 'Fechar opções' : 'Alterar plano'}
                            </button>
                            <button 
                              onClick={() => {
                                setActivePlan('Cancelado');
                                setPlanSuccessMsg('Sua assinatura foi agendada para cancelamento.');
                                setTimeout(() => setPlanSuccessMsg(''), 5000);
                              }}
                              className="px-6 py-2.5 bg-black/40 hover:bg-black/60 border border-white/10 rounded-xl font-medium transition-colors text-text-secondary hover:text-white text-sm"
                            >
                              Cancelar assinatura
                            </button>
                          </>
                        ) : (
                          <button 
                            onClick={() => {
                              setActivePlan('Premium 4K');
                              setPlanSuccessMsg('Assinatura Premium reativada com sucesso!');
                              setTimeout(() => setPlanSuccessMsg(''), 5000);
                            }}
                            className="px-6 py-2.5 bg-brand text-white rounded-xl font-medium transition-colors hover:bg-brand/90 text-sm"
                          >
                            Reativar Assinatura Premium
                          </button>
                        )}
                      </div>

                      {showPlansSelector && (
                        <div className="mt-8 border-t border-white/10 pt-6 space-y-4 animate-in fade-in duration-300">
                          <h4 className="font-medium text-sm text-white">Escolha seu novo plano:</h4>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {(['Básico 720p', 'Standard 1080p', 'Premium 4K'] as const).map((planKey) => (
                              <button
                                key={planKey}
                                onClick={() => {
                                  setActivePlan(planKey);
                                  setShowPlansSelector(false);
                                  setPlanSuccessMsg(`Plano alterado para ${planKey} com sucesso!`);
                                  setTimeout(() => setPlanSuccessMsg(''), 5000);
                                }}
                                className={`p-4 rounded-xl border text-left transition-all ${
                                  activePlan === planKey 
                                    ? 'bg-brand/10 border-brand text-brand' 
                                    : 'bg-black/40 border-white/5 hover:border-white/20 text-text-secondary hover:text-white'
                                }`}
                              >
                                <p className="font-bold text-sm text-white">{planKey}</p>
                                <p className="text-xs text-text-secondary mt-1">{PLANS[planKey].price}/mês</p>
                                <p className="text-[10px] text-text-secondary mt-2 leading-relaxed">{PLANS[planKey].quality}</p>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                    {/* Decorative element */}
                    <Shield className="absolute -bottom-6 -right-6 w-48 h-48 text-white/5 rotate-12" />
                  </div>
                </div>

                <div className="space-y-4">
                  <h2 className="text-xl font-medium border-b border-white/10 pb-4">Histórico de Pagamentos</h2>
                  <div className="space-y-2">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="flex justify-between items-center p-4 bg-black/30 rounded-xl">
                        <div>
                          <p className="font-medium">{activePlan === 'Cancelado' ? 'Premium 4K' : activePlan}</p>
                          <p className="text-xs text-text-secondary">15 de {['Maio', 'Abril', 'Março'][i-1]} de 2026</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">{activePlan === 'Cancelado' ? 'R$ 55,90' : (PLANS[activePlan as keyof typeof PLANS]?.price || 'R$ 55,90')}</p>
                          <button className="text-xs text-brand hover:underline mt-1">Baixar fatura</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })()}

          {activeTab === 'playback' && (
            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="space-y-4">
                <h2 className="text-xl font-medium border-b border-white/10 pb-4">Configurações de Vídeo</h2>
                
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">Reprodução Automática</h3>
                      <p className="text-sm text-text-secondary mt-1">Reproduzir o próximo episódio automaticamente</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="sr-only peer" 
                        checked={autoplay} 
                        onChange={(e) => setAutoplay(e.target.checked)} 
                      />
                      <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">Pré-visualização de Vídeo</h3>
                      <p className="text-sm text-text-secondary mt-1">Reproduzir trailers automaticamente na página inicial</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="sr-only peer" 
                        checked={previews} 
                        onChange={(e) => setPreviews(e.target.checked)} 
                      />
                      <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand"></div>
                    </label>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="text-xl font-medium border-b border-white/10 pb-4">Qualidade de Streaming</h2>
                <div className="space-y-4">
                  {['Automática (Recomendado)', 'Alta (4K HDR)', 'Média (1080p)', 'Baixa (Economia de dados)'].map((quality, i) => (
                    <label key={i} className="flex items-center gap-4 p-5 bg-black/50 border border-white/10 rounded-xl cursor-pointer group hover:bg-white/5 transition-all has-[:checked]:border-brand/50 has-[:checked]:bg-brand/5">
                      <input 
                        type="radio" 
                        name="quality" 
                        value={quality}
                        checked={streamingQuality === quality}
                        onChange={() => setStreamingQuality(quality)}
                        className="peer appearance-none w-5 h-5 min-w-[20px] border-2 border-white/30 rounded-full cursor-pointer checked:border-brand checked:border-[6px] transition-all bg-transparent outline-none" 
                      />
                      <span className="font-medium text-white/70 peer-checked:text-white group-hover:text-white transition-colors">{quality}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'audio' && (
            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="space-y-4">
                <h2 className="text-xl font-medium border-b border-white/10 pb-4">Preferências de Idioma</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-text-secondary mb-2">Áudio Padrão</label>
                    <CustomSelect
                      value={audioLanguage}
                      onChange={setAudioLanguage}
                      options={['Português (Brasil)', 'Inglês (Original)', 'Espanhol']}
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-text-secondary mb-2">Legendas Padrão</label>
                    <CustomSelect
                      value={subtitleLanguage}
                      onChange={setSubtitleLanguage}
                      options={['Português (Brasil)', 'Inglês', 'Espanhol', 'Desativado']}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="text-xl font-medium border-b border-white/10 pb-4">Aparência da Legenda</h2>
                
                <div className="p-8 bg-black/50 rounded-xl border border-white/10 flex items-center justify-center relative overflow-hidden mb-6 min-h-[160px]">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                  <img src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=1000" alt="Preview" className="absolute inset-0 w-full h-full object-cover opacity-50" referrerPolicy="no-referrer" />
                  <p className={`relative z-10 font-bold text-white text-center max-w-md ${
                    subtitleSize === 'Pequeno' ? 'text-lg' :
                    subtitleSize === 'Médio' ? 'text-2xl' :
                    subtitleSize === 'Grande' ? 'text-3xl' : 'text-4xl'
                  } ${
                    subtitleStyle === 'Fundo Semi-transparente' ? 'bg-black/50 px-3 py-1 rounded' :
                    subtitleStyle === 'Fundo Sólido' ? 'bg-black px-3 py-1 rounded' : ''
                  }`} 
                  style={{ 
                     textShadow: subtitleStyle === 'Drop Shadow' ? '2px 2px 4px rgba(0,0,0,0.8)' : 
                                subtitleStyle === 'Borda Contínua' ? '-1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000' : 'none',
                  }}>
                    {subtitleLanguage === 'Inglês' ? 'This is a demonstration of how your subtitles will look on screen.' : 
                     subtitleLanguage === 'Espanhol' ? 'Esta es una demonstración de cómo se verán tus subtítulos en la pantalla.' : 
                     subtitleLanguage === 'Desativado' ? '' :
                     'Esta é uma demonstração de como suas legendas ficarão na tela.'}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-text-secondary mb-2">Tamanho do texto</label>
                    <CustomSelect
                      value={subtitleSize}
                      onChange={setSubtitleSize}
                      options={['Pequeno', 'Médio', 'Grande', 'Extra Grande']}
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-text-secondary mb-2">Estilo da Fonte</label>
                    <CustomSelect
                      value={subtitleStyle}
                      onChange={setSubtitleStyle}
                      options={['Drop Shadow', 'Borda Contínua', 'Fundo Semi-transparente', 'Fundo Sólido']}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'devices' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div>
                <h2 className="text-xl font-medium mb-2">Seus Dispositivos</h2>
                <p className="text-sm text-text-secondary">Gerencie onde você está conectado atualmente. Seu plano permite até 4 telas simultâneas.</p>
              </div>

              {deviceMsg && (
                <div className="p-3 bg-green-500/10 text-green-400 border border-green-500/20 rounded-xl text-sm font-medium">
                  {deviceMsg}
                </div>
              )}

              <div className="space-y-3">
                {devices.map((device: any) => {
                  const IconComponent = device.icon === 'Smartphone' ? Smartphone : Monitor;
                  return (
                    <div 
                      key={device.id} 
                      className={`flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between p-4 bg-black/30 rounded-xl border transition-all ${
                        device.isCurrent ? 'border-brand/50 bg-brand/5' : 'border-white/5 hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-full ${device.isCurrent ? 'bg-brand/20 text-brand' : 'bg-white/5 text-text-secondary'}`}>
                          <IconComponent className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-medium">{device.name}</p>
                            {device.isCurrent && (
                              <span className="text-[10px] uppercase font-bold bg-brand text-white px-2 py-0.5 rounded">Atual</span>
                            )}
                          </div>
                          <p className="text-sm text-text-secondary">{device.location}</p>
                        </div>
                      </div>
                      {!device.isCurrent && (
                        <button 
                          onClick={() => handleDisconnectDevice(device.id)}
                          className="text-sm text-red-500 hover:text-red-400 font-medium transition-colors"
                        >
                          Desconectar
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              {devices.length > 1 && (
                <div className="pt-4 border-t border-white/10">
                  <button 
                    onClick={handleDisconnectAll}
                    className="text-red-500 hover:text-red-400 font-medium transition-colors"
                  >
                    Desconectar de todos os outros dispositivos
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="space-y-4">
                <h2 className="text-xl font-medium border-b border-white/10 pb-4">Preferências de Email</h2>
                
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">Novidades da Plataforma</h3>
                      <p className="text-sm text-text-secondary mt-1">Lançamentos, novos filmes e séries exclusivos</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="sr-only peer" 
                        checked={notifyPlatform} 
                        onChange={(e) => setNotifyPlatform(e.target.checked)} 
                      />
                      <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">Recomendações Personalizadas</h3>
                      <p className="text-sm text-text-secondary mt-1">Dicas baseadas no que você assiste</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="sr-only peer" 
                        checked={notifyPersonal} 
                        onChange={(e) => setNotifyPersonal(e.target.checked)} 
                      />
                      <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">Ofertas e Promoções</h3>
                      <p className="text-sm text-text-secondary mt-1">Descontos em pacotes e benefícios de parceiros</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="sr-only peer" 
                        checked={notifyPromo} 
                        onChange={(e) => setNotifyPromo(e.target.checked)} 
                      />
                      <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand"></div>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}
          {activeTab === 'help' && (
            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="space-y-4">
                <h2 className="text-xl font-medium border-b border-white/10 pb-4">Central de Ajuda</h2>
                
                <div className="space-y-6">
                  <p className="text-text-secondary">
                    Como podemos ajudar você hoje? Confira nossas perguntas frequentes abaixo ou entre em contato com o suporte.
                  </p>
                  
                  <div className="space-y-4">
                    <div className="bg-black/50 p-6 rounded-xl border border-white/10">
                      <h3 className="font-medium mb-2">Como alterar minha senha?</h3>
                      <p className="text-sm text-text-secondary">Você pode alterar sua senha na aba "Conta e Segurança" usando as opções de edição do perfil.</p>
                    </div>
                    
                    <div className="bg-black/50 p-6 rounded-xl border border-white/10">
                      <h3 className="font-medium mb-2">Problemas com a reprodução de vídeo?</h3>
                      <p className="text-sm text-text-secondary">Verifique sua conexão com a internet ou acesse a aba "Reprodução e Qualidade" para ajustar a resolução de vídeo de acordo com sua banda.</p>
                    </div>

                    <div className="bg-black/50 p-6 rounded-xl border border-white/10">
                      <h3 className="font-medium mb-2">Como cancelo minha assinatura?</h3>
                      <p className="text-sm text-text-secondary">Acesse a aba "Assinatura e Faturamento" e clique no botão de cancelar assinatura, localizado na seção final do painel de detalhes do plano ativo.</p>
                    </div>
                  </div>
                  
                  <button className="w-full bg-brand/10 text-brand px-6 py-4 rounded-xl font-medium hover:bg-brand/20 transition-all border border-brand/20">
                    Falar com o Suporte
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
