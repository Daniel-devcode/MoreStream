import { Clock, Bookmark, ChevronRight, Edit2, X, Upload } from 'lucide-react';
import { MOCK_CONTENT } from '../lib/mockData';
import { Link, useNavigate } from 'react-router-dom';
import React, { useState, useEffect, useRef } from 'react';
import { supabase } from '../lib/supabase';
import { useMyList, useContinueWatching } from '../lib/useUserData';

const AVATAR_PRESETS = [
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=b6e3f4',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka&backgroundColor=c0aede',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Robert&backgroundColor=d1d4f9',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Eliza&backgroundColor=ffdfbf',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Max&backgroundColor=ffd5dc',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Liliana&backgroundColor=b6e3f4',
];

export default function Profile() {
  const navigate = useNavigate();
  const [userName, setUserName] = useState('Carregando...');
  const [userInitial, setUserInitial] = useState('?');
  const [avatar, setAvatar] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState('');
  const [editAvatar, setEditAvatar] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { myList } = useMyList();
  const { continueWatching } = useContinueWatching();

  const realContinueWatching = continueWatching.map(id => MOCK_CONTENT.find(c => c.id === id)).filter(Boolean) as typeof MOCK_CONTENT;
  const realMyList = myList.map(id => MOCK_CONTENT.find(c => c.id === id)).filter(Boolean) as typeof MOCK_CONTENT;

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { data, error } = await supabase.auth.getUser();
        if (error) {
          console.warn("Auth error:", error.message);
          if (error.message.toLowerCase().includes('refresh token')) {
            await supabase.auth.signOut().catch(() => {});
          }
          navigate('/login');
          return;
        }
        const user = data?.user;
        if (user) {
          setUserName(user.user_metadata?.name || user.email || 'Usuário');
          setUserInitial((user.user_metadata?.name || user.email || 'U').charAt(0).toUpperCase());
          setAvatar(user.user_metadata?.avatar || null);
        } else {
          navigate('/login');
        }
      } catch (err) {
        console.warn("Supabase auth exception:", err);
        navigate('/login');
      }
    };
    
    fetchUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        navigate('/login');
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const openEditModal = () => {
    setEditName(userName);
    setEditAvatar(avatar);
    setIsEditing(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditAvatar(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const saveProfile = async () => {
    setIsSaving(true);
    try {
      const { error } = await supabase.auth.updateUser({
        data: {
          name: editName,
          avatar: editAvatar,
        }
      });
      if (error) throw error;
      setUserName(editName);
      setAvatar(editAvatar);
      setUserInitial((editName || 'U').charAt(0).toUpperCase());
      setIsEditing(false);
    } catch (error) {
      console.error("Error updating profile:", error);
      alert("Erro ao atualizar o perfil");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="p-6 md:p-12 max-w-6xl mx-auto min-h-screen">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-12 pb-12 border-b border-white/10 text-center sm:text-left relative">
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-tr from-brand to-orange-500 p-1 shrink-0 relative">
          <div className="w-full h-full rounded-full bg-bg-surface flex items-center justify-center text-2xl sm:text-3xl font-serif overflow-hidden">
            {avatar ? (
              <img src={avatar} alt="User Avatar" className="w-full h-full object-cover" />
            ) : (
              userInitial
            )}
          </div>
        </div>
        <div className="flex flex-col justify-center">
          <div className="flex items-center gap-3 justify-center sm:justify-start">
            <h1 className="text-2xl sm:text-3xl font-serif font-bold mb-1">{userName}</h1>
            <button 
              onClick={openEditModal}
              className="p-2 hover:bg-white/10 rounded-full transition-colors text-text-secondary hover:text-white"
            >
              <Edit2 className="w-4 h-4" />
            </button>
          </div>
          <p className="text-text-secondary uppercase tracking-wider text-[10px] sm:text-sm">Plano Premium</p>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-bg-base border border-white/10 p-6 rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto disable-scrollbar relative">
            <button 
              onClick={() => setIsEditing(false)}
              className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-serif font-bold mb-6">Editar Perfil</h2>
            
            <div className="space-y-6">
              {/* Avatar section */}
              <div className="flex flex-col items-center gap-4">
                <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-brand relative group">
                  {editAvatar ? (
                    <img src={editAvatar} alt="Edit Avatar" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-bg-surface flex items-center justify-center text-3xl font-serif">{userInitial}</div>
                  )}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                     <Upload className="w-6 h-6 text-white" />
                  </div>
                  <input type="file" accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer" onChange={handleFileChange} ref={fileInputRef} />
                </div>
                
                <span className="text-xs text-text-secondary uppercase tracking-wider">Ou escolha um avatar:</span>
                <div className="flex flex-wrap gap-3 justify-center">
                  {AVATAR_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      onClick={() => setEditAvatar(preset)}
                      className={`w-12 h-12 rounded-full border-2 transition-all duration-200 ${
                        editAvatar === preset ? 'border-brand scale-110' : 'border-transparent hover:border-white/50 opacity-50 hover:opacity-100'
                      }`}
                    >
                      <img src={preset} alt="Avatar Preset" className="w-full h-full rounded-full" />
                    </button>
                  ))}
                  {/* Option to clear avatar */}
                  <button
                    onClick={() => setEditAvatar(null)}
                    className={`w-12 h-12 rounded-full border-2 border-dashed border-white/20 flex items-center justify-center text-xs transition-all duration-200 hover:border-white/50 ${!editAvatar ? 'border-brand text-brand' : 'text-text-secondary'}`}
                  >
                    Sem
                  </button>
                </div>
              </div>

              {/* Name section */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-text-secondary mb-2">Nome de Exibição</label>
                <input 
                  type="text" 
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand transition-colors"
                />
              </div>

              <div className="pt-4 flex gap-3">
                <button 
                  onClick={() => setIsEditing(false)}
                  className="flex-1 py-3 rounded-xl border border-white/10 hover:bg-white/5 font-medium transition-colors"
                >
                  Cancelar
                </button>
                <button 
                  onClick={saveProfile}
                  disabled={isSaving}
                  className="flex-1 py-3 rounded-xl bg-brand font-medium hover:bg-brand/90 transition-colors disabled:opacity-50"
                >
                  {isSaving ? 'Salvando...' : 'Salvar'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-12">
        {/* Content Area */}
        <div className="lg:col-span-2 space-y-12">
          
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-medium flex items-center gap-2"><Clock className="text-brand w-5 h-5"/> Continuar assistindo</h2>
              <button className="text-sm text-text-secondary hover:text-white">Ver tudo</button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {realContinueWatching.length === 0 && <p className="text-text-secondary text-sm md:col-span-3">Você ainda não começou a assistir nada.</p>}
              {realContinueWatching.slice(0, 6).map(item => (
                <Link to={`/play/${item.id}`} key={item.id} className="block group">
                  <div className="aspect-video rounded-xl overflow-hidden relative mb-2">
                    <img referrerPolicy="no-referrer" src={item.bannerImage} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-white/20">
                      <div className="h-full bg-brand" style={{ width: `${Math.random() * 60 + 20}%` }}></div>
                    </div>
                  </div>
                  <h4 className="text-sm font-medium truncate">{item.title}</h4>
                </Link>
              ))}
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-medium flex items-center gap-2"><Bookmark className="text-brand w-5 h-5"/> Minha Lista</h2>
              <button className="text-sm text-text-secondary hover:text-white">Ver tudo</button>
            </div>
            <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
              {realMyList.length === 0 && <p className="text-text-secondary text-sm md:col-span-4">Sua lista está vazia.</p>}
              {realMyList.slice(0, 8).map(item => (
                <Link to={`/title/${item.id}`} key={item.id} className="block group">
                  <div className="aspect-[2/3] rounded-lg overflow-hidden relative mb-2 bg-white/5 flex items-center justify-center">
                    {item.coverImage ? (
                      <img referrerPolicy="no-referrer" src={item.coverImage} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <span className="text-white/20 font-bold uppercase">{item.title.charAt(0)}</span>
                    )}
                  </div>
                  <h4 className="text-xs font-medium truncate text-text-secondary group-hover:text-white">{item.title}</h4>
                </Link>
              ))}
            </div>
          </section>

        </div>

        {/* Settings Sidebar */}
        <div className="space-y-4">
          <h3 className="text-sm uppercase tracking-wider text-text-secondary mb-4 ml-2">Conta</h3>
          
          <button 
            onClick={() => navigate('/history')}
            className="w-full flex items-center justify-between p-4 glass-panel rounded-xl hover:bg-white/5 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Bookmark className="text-text-secondary w-5 h-5" />
              <span className="font-medium">Histórico de Visualização</span>
            </div>
            <ChevronRight className="text-text-secondary w-4 h-4" />
          </button>

        </div>
      </div>
    </div>
  );
}
