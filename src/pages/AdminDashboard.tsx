import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Users, Film, Activity, Settings, BarChart3, Database, Plus, Edit2, Trash2, Search, Check, X, Shield, Menu } from 'lucide-react';
import Logo from '../components/Logo';
import { MOCK_CONTENT } from '../lib/mockData';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [contentList, setContentList] = useState(MOCK_CONTENT);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoadingUsers, setIsLoadingUsers] = useState(false);
  const [usersError, setUsersError] = useState('');

  // Users State
  const [usersList, setUsersList] = useState<any[]>([
    { id: 1, name: 'Admin Silva', email: 'admin@morestream.com', role: 'admin', status: 'active', joined: '2023-01-15' },
    { id: 2, name: 'João Souza', email: 'joao.souza@gmail.com', role: 'user', status: 'active', joined: '2023-05-22' }
  ]);

  useEffect(() => {
    if (activeTab === 'users') {
      fetchUsers();
    }
  }, [activeTab]);

  const fetchUsers = async () => {
    setIsLoadingUsers(true);
    setUsersError('');
    try {
      const res = await fetch('/api/admin/users');
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Erro ao carregar usuários');
      }
      const data = await res.json();
      
      const formattedUsers = data.users.map((u: any) => ({
        id: u.id,
        name: u.user_metadata?.name || u.email.split('@')[0] || 'Unknown',
        email: u.email,
        role: u.role || 'user',
        status: 'active', // Mock status
        joined: new Date(u.created_at).toISOString().split('T')[0]
      }));

      setUsersList(formattedUsers);
    } catch (e: any) {
      console.error(e);
      setUsersError(e.message);
    } finally {
      setIsLoadingUsers(false);
    }
  };

  // Mock System Settings
  const [systemSettings, setSystemSettings] = useState({
    siteName: 'MoreStream',
    maintenanceMode: false,
    allowRegistrations: true,
    requireEmailVerification: false,
    maxProfilesPerAccount: 4
  });

  useEffect(() => {
    const isAdmin = localStorage.getItem('isAdmin');
    if (!isAdmin) {
      navigate('/admin/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    navigate('/admin/login');
  };

  const handleDeleteContent = (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir este conteúdo?')) {
      setContentList(contentList.filter(item => item.id !== id));
    }
  };

  const handleDeleteUser = (id: number) => {
    if (window.confirm('Tem certeza que deseja remover este usuário?')) {
      setUsersList(usersList.filter(user => user.id !== id));
    }
  };

  const toggleUserStatus = (id: number) => {
    setUsersList(usersList.map(user => {
      if (user.id === id) {
        return { ...user, status: user.status === 'active' ? 'inactive' : 'active' };
      }
      return user;
    }));
  };

  const handleSettingChange = (key: string, value: any) => {
    setSystemSettings(prev => ({ ...prev, [key]: value }));
  };

  const filteredContent = contentList.filter(item => 
    item.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = [
    { label: 'Usuários Ativos', value: usersList.filter(u => u.status === 'active').length.toString(), icon: Users, color: 'text-blue-500' },
    { label: 'Conteúdos', value: contentList.length.toString(), icon: Film, color: 'text-brand' },
    { label: 'Visualizações Hoje', value: '8,432', icon: Activity, color: 'text-green-500' },
    { label: 'Receita (Estivada)', value: 'R$ 12.450', icon: BarChart3, color: 'text-purple-500' },
  ];

  return (
    <div className="min-h-screen border-t-4 border-brand bg-bg-base flex flex-col md:flex-row relative">
      {/* Mobile Header Sidebar Toggle */}
      <div className="md:hidden flex items-center justify-between p-4 border-b border-white/5 bg-black/50 backdrop-blur-md sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <Logo size="sm" />
          <span className="font-bold text-xs tracking-widest text-brand uppercase">Admin</span>
        </div>
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 bg-white/5 border border-white/10 rounded-lg text-white"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Admin Sidebar */}
      <aside className={`
        fixed md:sticky top-0 left-0 h-screen md:h-screen w-64 glass-panel border-r border-white/5 flex flex-col z-50 transition-transform duration-300
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="p-6 border-b border-white/10 flex items-center justify-between md:justify-start gap-3">
          <div className="flex items-center gap-3">
            <Logo size="sm" />
            <span className="font-bold text-sm tracking-widest text-brand uppercase">Admin</span>
          </div>
          <button className="md:hidden text-white/50 hover:text-white" onClick={() => setIsMobileMenuOpen(false)}>
            <X size={24} />
          </button>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {[
            { id: 'overview', label: 'Visão Geral', icon: BarChart3 },
            { id: 'content', label: 'Gerenciar Conteúdo', icon: Film },
            { id: 'users', label: 'Usuários', icon: Users },
            { id: 'system', label: 'Sistema', icon: Database },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                activeTab === item.id 
                  ? 'bg-brand/20 text-white' 
                  : 'text-text-secondary hover:bg-white/5 hover:text-white'
              }`}
            >
              <item.icon size={20} className={activeTab === item.id ? 'text-brand' : ''} />
              <span className="font-medium text-sm">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 p-3 rounded-xl text-text-secondary hover:bg-red-500/10 hover:text-red-500 transition-colors"
          >
            <LogOut size={20} />
            <span className="font-medium text-sm">Sair do Painel</span>
          </button>
        </div>
      </aside>

      {/* Overlay for mobile when sidebar is open */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Admin Content */}
      <main className="flex-1 p-4 sm:p-8 overflow-y-auto max-w-full">
        <header className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold font-sans tracking-tight">Painel Administrativo</h1>
            <p className="text-sm sm:text-base text-text-secondary mt-1">Bem-vindo ao centro de controle MoreStream.</p>
          </div>
          <div className="flex items-center gap-4 self-end sm:self-auto">
            <button className="p-2 rounded-full bg-white/5 text-text-secondary hover:text-white transition-colors">
              <Settings size={22} />
            </button>
            <div className="w-10 h-10 rounded-full bg-brand flex items-center justify-center font-bold text-lg border-2 border-white/20 shadow-lg">
              <Shield size={20} className="text-white" />
            </div>
          </div>
        </header>

        {activeTab === 'overview' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((stat, idx) => (
                <div key={idx} className="glass-panel p-6 rounded-2xl flex items-center gap-4 shadow-xl">
                  <div className={`p-4 rounded-full bg-white/5 ${stat.color}`}>
                    <stat.icon size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-text-secondary font-medium">{stat.label}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Recent Content */}
            <div className="glass-panel rounded-2xl overflow-hidden shadow-xl">
              <div className="p-6 border-b border-white/10 flex items-center justify-between">
                <h2 className="text-lg font-bold">Conteúdos Recentes</h2>
                <button onClick={() => setActiveTab('content')} className="text-sm text-brand hover:underline font-medium">Ver todos</button>
              </div>
              <div className="p-0 overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[600px]">
                  <thead>
                    <tr className="border-b border-white/10 bg-white/5 text-text-secondary text-sm">
                      <th className="p-4 font-medium rounded-tl-xl">Capa</th>
                      <th className="p-4 font-medium">Título</th>
                      <th className="p-4 font-medium">Tipo</th>
                      <th className="p-4 font-medium">Ano</th>
                      <th className="p-4 font-medium rounded-tr-xl">Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {contentList.slice(0, 5).map((item) => (
                      <tr key={item.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                        <td className="p-4">
                          <img src={item.coverImage} referrerPolicy="no-referrer" alt={item.title} className="w-12 h-16 object-cover rounded-md shadow-md" />
                        </td>
                        <td className="p-4 font-medium">{item.title}</td>
                        <td className="p-4">
                          <span className={`px-3 py-1.5 text-xs font-semibold rounded-full ${item.type === 'movie' ? 'bg-blue-500/20 text-blue-400' : 'bg-purple-500/20 text-purple-400'}`}>
                            {item.type === 'movie' ? 'Filme' : 'Série'}
                          </span>
                        </td>
                        <td className="p-4 text-text-secondary">{item.year}</td>
                        <td className="p-4">
                          <button onClick={() => setActiveTab('content')} className="text-sm text-text-secondary hover:text-white p-2 bg-white/10 rounded-lg mr-2 transition-colors">
                            <Edit2 size={16} />
                          </button>
                          <button onClick={() => handleDeleteContent(item.id)} className="text-sm text-red-400 hover:text-red-300 p-2 bg-red-500/10 rounded-lg transition-colors">
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'content' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
              <div className="relative w-full sm:w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary w-5 h-5" />
                <input
                  type="text"
                  placeholder="Buscar conteúdo..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:border-brand transition-colors"
                />
              </div>
              <button 
                onClick={() => alert('Função de adicionar será implementada no backend.')}
                className="w-full sm:w-auto bg-brand hover:bg-red-700 text-white px-6 py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 shadow-lg shadow-brand/20"
              >
                <Plus size={20} />
                Novo Conteúdo
              </button>
            </div>

            <div className="glass-panel rounded-2xl overflow-hidden shadow-xl">
              <div className="p-0 overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[800px]">
                  <thead>
                    <tr className="border-b border-white/10 bg-white/5 text-text-secondary text-sm">
                      <th className="p-4 font-medium rounded-tl-xl">Capa</th>
                      <th className="p-4 font-medium">Título</th>
                      <th className="p-4 font-medium">Gêneros</th>
                      <th className="p-4 font-medium">Tipo</th>
                      <th className="p-4 font-medium">Classificação</th>
                      <th className="p-4 font-medium rounded-tr-xl">Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredContent.map((item) => (
                      <tr key={item.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                        <td className="p-4">
                          <img src={item.coverImage} referrerPolicy="no-referrer" alt={item.title} className="w-12 h-16 object-cover rounded-md shadow-md" />
                        </td>
                        <td className="p-4 font-medium">
                          {item.title}
                          <div className="text-xs text-text-secondary mt-1">{item.year} • {item.duration}</div>
                        </td>
                        <td className="p-4">
                          <div className="flex flex-wrap gap-1">
                            {item.genre.slice(0, 2).map((g, i) => (
                              <span key={i} className="text-xs bg-white/10 px-2 py-1 rounded">
                                {g}
                              </span>
                            ))}
                            {item.genre.length > 2 && <span className="text-xs bg-white/10 px-2 py-1 rounded">+{item.genre.length - 2}</span>}
                          </div>
                        </td>
                        <td className="p-4">
                          <span className={`px-3 py-1.5 text-xs font-semibold rounded-full ${item.type === 'movie' ? 'bg-blue-500/20 text-blue-400' : 'bg-purple-500/20 text-purple-400'}`}>
                            {item.type === 'movie' ? 'Filme' : 'Série'}
                          </span>
                        </td>
                        <td className="p-4">
                          <span className="bg-white/10 px-2 py-1 rounded text-xs text-white/80 border border-white/10">{item.rating}</span>
                        </td>
                        <td className="p-4">
                          <div className="flex gap-2">
                            <button onClick={() => alert(`Editar ${item.title}`)} className="text-text-secondary hover:text-white p-2 bg-white/10 rounded-lg transition-colors">
                              <Edit2 size={16} />
                            </button>
                            <button onClick={() => handleDeleteContent(item.id)} className="text-red-400 hover:text-red-300 p-2 bg-red-500/10 rounded-lg transition-colors">
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {filteredContent.length === 0 && (
                      <tr>
                        <td colSpan={6} className="p-8 text-center text-text-secondary">
                          Nenhum conteúdo encontrado.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
              <div className="relative w-full sm:w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary w-5 h-5" />
                <input
                  type="text"
                  placeholder="Buscar usuários..."
                  className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:border-brand transition-colors"
                />
              </div>
            </div>

            <div className="glass-panel rounded-2xl overflow-hidden shadow-xl">
              <div className="p-0 overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[700px]">
                  <thead>
                    <tr className="border-b border-white/10 bg-white/5 text-text-secondary text-sm">
                      <th className="p-4 font-medium rounded-tl-xl">Nome</th>
                      <th className="p-4 font-medium">Email</th>
                      <th className="p-4 font-medium">Status</th>
                      <th className="p-4 font-medium">Papel</th>
                      <th className="p-4 font-medium">Data de Cadastro</th>
                      <th className="p-4 font-medium rounded-tr-xl">Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {isLoadingUsers && (
                      <tr>
                        <td colSpan={6} className="p-8 text-center text-text-secondary">
                          Carregando usuários do sistema...
                        </td>
                      </tr>
                    )}
                    {usersError && !isLoadingUsers && (
                      <tr>
                        <td colSpan={6} className="p-8 text-center text-red-400 bg-red-500/10">
                          {usersError}
                          <p className="text-xs text-text-secondary mt-2">Para listar usuários reais, adicione SUPABASE_SERVICE_ROLE_KEY no ambiente.</p>
                        </td>
                      </tr>
                    )}
                    {!isLoadingUsers && !usersError && usersList.map((user) => (
                      <tr key={user.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                        <td className="p-4 font-medium flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-brand/20 text-brand flex items-center justify-center font-bold text-xs border border-brand/30">
                            {user.name.charAt(0)}
                          </div>
                          {user.name}
                        </td>
                        <td className="p-4 text-text-secondary text-sm">{user.email}</td>
                        <td className="p-4">
                          <span className={`px-3 py-1.5 text-xs font-semibold rounded-full flex items-center gap-1 w-fit ${user.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                            {user.status === 'active' ? <Check size={12} /> : <X size={12} />}
                            {user.status === 'active' ? 'Ativo' : 'Inativo'}
                          </span>
                        </td>
                        <td className="p-4">
                          <span className={`text-xs px-2 py-1 rounded ${user.role === 'admin' ? 'bg-brand/20 text-brand border border-brand/30' : 'bg-white/10 text-white/70'}`}>
                            {user.role === 'admin' ? 'Administrador' : 'Usuário'}
                          </span>
                        </td>
                        <td className="p-4 text-text-secondary text-sm">{user.joined}</td>
                        <td className="p-4">
                          <div className="flex gap-2">
                            <button 
                              onClick={() => toggleUserStatus(user.id)} 
                              className={`text-sm p-2 rounded-lg transition-colors ${user.status === 'active' ? 'text-yellow-400 hover:bg-yellow-400/10' : 'text-green-400 hover:bg-green-400/10'}`}
                              title={user.status === 'active' ? 'Desativar usuário' : 'Ativar usuário'}
                            >
                              {user.status === 'active' ? <X size={16} /> : <Check size={16} />}
                            </button>
                            <button 
                              onClick={() => handleDeleteUser(user.id)} 
                              disabled={user.role === 'admin'}
                              className={`text-sm p-2 rounded-lg transition-colors ${user.role === 'admin' ? 'text-white/20 cursor-not-allowed' : 'text-red-400 hover:bg-red-500/10 hover:text-red-300'}`}
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'system' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-3xl">
            
            <div className="glass-panel p-8 rounded-2xl shadow-xl">
              <h2 className="text-xl font-bold mb-6 pb-4 border-b border-white/10 flex items-center gap-2">
                <Database className="text-brand" />
                Configurações Gerais
              </h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">Nome do Site</label>
                  <input
                    type="text"
                    value={systemSettings.siteName}
                    onChange={(e) => handleSettingChange('siteName', e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-brand transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">Máximo de Perfis por Conta</label>
                  <input
                    type="number"
                    value={systemSettings.maxProfilesPerAccount}
                    onChange={(e) => handleSettingChange('maxProfilesPerAccount', parseInt(e.target.value))}
                    min={1}
                    max={10}
                    className="w-full bg-black/40 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-brand transition-colors"
                  />
                </div>

                <div className="pt-4 space-y-4">
                  <h3 className="text-sm font-medium text-text-secondary">Controles do Sistema</h3>
                  
                  <label className="flex items-center justify-between p-4 rounded-xl border border-white/10 hover:bg-white/5 transition-colors cursor-pointer">
                    <div>
                      <p className="font-medium text-white">Permitir Novos Registros</p>
                      <p className="text-xs text-text-secondary">Permite que novos usuários criem contas na plataforma.</p>
                    </div>
                    <div className={`relative w-12 h-6 rounded-full transition-colors ${systemSettings.allowRegistrations ? 'bg-brand' : 'bg-white/20'}`}>
                      <input 
                        type="checkbox" 
                        className="sr-only" 
                        checked={systemSettings.allowRegistrations}
                        onChange={(e) => handleSettingChange('allowRegistrations', e.target.checked)}
                      />
                      <div className={`absolute top-1 bg-white w-4 h-4 rounded-full transition-transform ${systemSettings.allowRegistrations ? 'left-7' : 'left-1'}`}></div>
                    </div>
                  </label>

                  <label className="flex items-center justify-between p-4 rounded-xl border border-white/10 hover:bg-white/5 transition-colors cursor-pointer">
                    <div>
                      <p className="font-medium text-white">Exigir Verificação de E-mail</p>
                      <p className="text-xs text-text-secondary">Exige confirmação via link no e-mail para acesso.</p>
                    </div>
                    <div className={`relative w-12 h-6 rounded-full transition-colors ${systemSettings.requireEmailVerification ? 'bg-brand' : 'bg-white/20'}`}>
                      <input 
                        type="checkbox" 
                        className="sr-only" 
                        checked={systemSettings.requireEmailVerification}
                        onChange={(e) => handleSettingChange('requireEmailVerification', e.target.checked)}
                      />
                      <div className={`absolute top-1 bg-white w-4 h-4 rounded-full transition-transform ${systemSettings.requireEmailVerification ? 'left-7' : 'left-1'}`}></div>
                    </div>
                  </label>

                  <label className="flex items-center justify-between p-4 rounded-xl border border-red-500/30 hover:bg-red-500/5 transition-colors cursor-pointer">
                    <div>
                      <p className="font-medium text-red-400">Modo de Manutenção</p>
                      <p className="text-xs text-text-secondary">Desativa o acesso de usuários não-administradores à plataforma.</p>
                    </div>
                    <div className={`relative w-12 h-6 rounded-full transition-colors ${systemSettings.maintenanceMode ? 'bg-red-500' : 'bg-white/20'}`}>
                      <input 
                        type="checkbox" 
                        className="sr-only" 
                        checked={systemSettings.maintenanceMode}
                        onChange={(e) => handleSettingChange('maintenanceMode', e.target.checked)}
                      />
                      <div className={`absolute top-1 bg-white w-4 h-4 rounded-full transition-transform ${systemSettings.maintenanceMode ? 'left-7' : 'left-1'}`}></div>
                    </div>
                  </label>
                </div>

                <div className="pt-4 border-t border-white/10 flex justify-end">
                  <button className="bg-brand hover:bg-red-700 text-white px-6 py-3 rounded-xl font-medium transition-colors shadow-lg shadow-brand/20">
                    Salvar Configurações
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

