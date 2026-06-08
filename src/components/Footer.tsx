import React, { useState, useRef, useEffect } from 'react';
import { Globe, ChevronDown, X, MessageSquare, Phone, Mail, HelpCircle, CheckCircle } from 'lucide-react';
import { useLanguage, LanguageType } from '../lib/useLanguage';
import { motion, AnimatePresence } from 'motion/react';

const TRANSLATIONS = {
  'Português': {
    phone: 'Dúvidas? Ligue para 0800 591 8943',
    faq: 'Perguntas frequentes',
    help: 'Central de Ajuda',
    terms: 'Termos de Uso',
    privacy: 'Privacidade',
    region: 'MoreStream Brasil',
    recaptcha: 'Esta página é protegida pelo Google reCAPTCHA para garantir que você não é um robô.',
    close: 'Fechar',
    contactSupport: 'Não encontrou o que procurava? Conte conosco:',
    sendMessage: 'Enviar Mensagem',
    subject: 'Assunto',
    message: 'Sua Mensagem',
    emailPlaceholder: 'Seu e-mail de contato',
    subjectPlaceholder: 'Ex: Dúvida sobre reprodução offline',
    messagePlaceholder: 'Descreva seu problema ou dúvida em detalhes...',
    emailSentSuccess: 'Obrigado! Recebemos sua mensagem e entraremos em contato em até 24 horas.',
    faqTitle: 'Perguntas Frequentes',
    helpTitle: 'Central de Ajuda MoreStream',
    termsTitle: 'Termos de Uso',
    privacyTitle: 'Declaração de Privacidade'
  },
  'English': {
    phone: 'Questions? Call 0800 591 8943',
    faq: 'FAQ',
    help: 'Help Center',
    terms: 'Terms of Use',
    privacy: 'Privacy',
    region: 'MoreStream International',
    recaptcha: 'This page is protected by Google reCAPTCHA to ensure you are not a bot.',
    close: 'Close',
    contactSupport: 'Didn\'t find what you were looking for? We are here for you:',
    sendMessage: 'Send Message',
    subject: 'Subject',
    message: 'Your Message',
    emailPlaceholder: 'Your contact email',
    subjectPlaceholder: 'E.g., Offline playback query',
    messagePlaceholder: 'Describe your issue or question in detail...',
    emailSentSuccess: 'Thank you! We have received your message and will get back to you within 24 hours.',
    faqTitle: 'Frequently Asked Questions',
    helpTitle: 'MoreStream Help Center',
    termsTitle: 'Terms of Use',
    privacyTitle: 'Privacy Statement'
  },
  'Español': {
    phone: '¿Preguntas? Llame al 0800 591 8943',
    faq: 'Preguntas frecuentes',
    help: 'Centro de ayuda',
    terms: 'Términos de uso',
    privacy: 'Privacidad',
    region: 'MoreStream España',
    recaptcha: 'Esta página está protegida por Google reCAPTCHA para garantizar que no eres un robot.',
    close: 'Cerrar',
    contactSupport: '¿No encontraste lo que buscabas? Cuenta con nosotros:',
    sendMessage: 'Enviar Mensaje',
    subject: 'Asunto',
    message: 'Tu Mensaje',
    emailPlaceholder: 'Tu correo de contacto',
    subjectPlaceholder: 'Ej: Duda sobre reproducción offline',
    messagePlaceholder: 'Describe tu problema o duda con detalle...',
    emailSentSuccess: '¡Gracias! Hemos recibido tu mensaje y te responderemos en un plazo de 24 horas.',
    faqTitle: 'Preguntas Frequentes',
    helpTitle: 'Centro de Ayuda de MoreStream',
    termsTitle: 'Términos de Uso',
    privacyTitle: 'Declaración de Privacidad'
  }
};

const MODAL_CONTENT = {
  'Português': {
    faq: [
      { q: 'O que é o MoreStream?', a: 'O MoreStream é um serviço de streaming premium com foco em uma experiência fluida, sem anúncios e com velocidade otimizada em alta definição.' },
      { q: 'Quanto custa o serviço?', a: 'Oferecemos planos acessíveis a partir de R$ 19,90/mês. Você pode explorar todo o catálogo ilimitado sem anúncios ou contratos abusivos.' },
      { q: 'Onde posso assistir?', a: 'Assista onde quiser. Entre com sua conta MoreStream para começar a assistir no celular, tablet, computador, console de jogos ou Smart TV imediatamente.' },
      { q: 'Como faço para cancelar?', a: 'O cancelamento é extremamente simples e online. Não há taxas de cancelamento: configure tudo em apenas 2 cliques na área de Definições da sua conta.' }
    ],
    terms: [
      { title: '1. Aceitação do Serviço', content: 'Ao utilizar a plataforma MoreStream, você concorda inteiramente com estas diretrizes e garante possuir maioridade legal para contratar o serviço.' },
      { title: '2. Direitos de Propriedade Intelectual', content: 'Todos os filmes, séries, artes, covers e trilhas sonoras exibidos são de propriedade intelectual de suas respectivas licenciadoras ou do próprio MoreStream.' },
      { title: '3. Assinatura e Renovação', content: 'A cobrança ocorre de forma mensal de maneira automatizada. Você pode remover ou alterar seu método de pagamento preferencial diretamente pelas Configurações.' },
      { title: '4. Restrições de Compartilhamento', content: 'As contas se aplicam para fins pessoais e familiares, podendo ser gerenciadas conforme os perfis cadastrados no painel.' }
    ],
    privacy: [
      { title: '1. Coleta de Informações', content: 'Coletamos dados de preferência (como os títulos avaliados e sua seção de Continuar Assistindo) visando unicamente oferecer recomendações automatizadas mais precisas.' },
      { title: '2. Segurança Local', content: 'Suas preferências, lista de favoritos, e progresso de vídeos são guardados com segurança local (utilizando localStorage e encriptação padrão de ponta).' },
      { title: '3. Proteção e Transparência', content: 'Não vendemos nenhuma informação de usuário para terceiros. Você tem total controle para desativar cookies ou limpar o cache do seu player a qualquer instante.' }
    ]
  },
  'English': {
    faq: [
      { q: 'What is MoreStream?', a: 'MoreStream is a premium streaming service designed to deliver flat-rate movies, shows and animations smoothly, without intrusive advertising.' },
      { q: 'How much does it cost?', a: 'We offer plans starting from $4.99/month. You can stream our complete catalog with high-definition rendering at budget-friendly rates.' },
      { q: 'Where can I watch?', a: 'Access high-quality streams from anywhere! Log in into your profile on smartphones, computers, tablets, or televisions instantly.' },
      { q: 'How do I cancel?', a: 'Cancel instantly online. There are absolutely no termination administrative costs or annoying contracts to hold you back.' }
    ],
    terms: [
      { title: '1. Terms Acceptance', content: 'By exploring and streaming video content on MoreStream, you declare you have read and agreed to these digital distribution guidelines.' },
      { title: '2. License Restrictions', content: 'All shows, films, audio tracks and images shown remains high-value protected copyright properties belonging to the platform and associated studios.' },
      { title: '3. Billing Terms', content: 'The subscription is renewed month-by-month at the beginning of the monthly period, charged automatically to your configured wallet or credit card.' },
      { title: '4. Non-commercial Usage', content: 'Streaming privileges are restricted strictly to human consumers for personal home entertainment and non-resale operations.' }
    ],
    privacy: [
      { title: '1. Collected Metadata', content: 'We gather content ratings and watch histores to personalize home page carousels and highlight releases that perfectly fit your unique tastes.' },
      { title: '2. Cache and Storage', content: 'Essential app state parameters (like current subtitles size or chosen UI language) are persisted directly inside safe local storage.' },
      { title: '3. Full Control & Sharing', content: 'Your viewing activities are kept highly classified. We strictly prohibit external sharing of user analytics or user passwords.' }
    ]
  },
  'Español': {
    faq: [
      { q: '¿Qué es MoreStream?', a: 'MoreStream es un servicio de vídeo premium con optimización de streaming, libre de anuncios y preparado para alta resolución.' },
      { q: '¿Cuánto cuesta?', a: 'Ofrecemos planes cómodos a partir de €4,99/mes. Tendrás acceso absoluto al catálogo entero sin renovaciones sorpresivas.' },
      { q: '¿Dónde puedo ver?', a: '¡Mira las películas y series donde y cuando quieras! Compatible con ordenadores, teléfonos móviles, tablets y monitores Smart TV.' },
      { q: '¿Cómo puedo cancelar?', a: 'La cancelación de suscripciones es 100% online y sin preguntas molestas. Ajusta tu renovación temporal en Configuración.' }
    ],
    terms: [
      { title: '1. Términos de aceptación', content: 'El ingreso habitual a MoreStream constituye conformidad inmediata y formal con esta normativa aplicable.' },
      { title: '2. Propiedad Intelectual', content: 'Las películas, bandas sonoras e imágenes gráficas son propiedad de marcas oficiales protegidas por normativas universales.' },
      { title: '3. Pagos y Cobros', content: 'Las recargas o tarifas recurrentes se cobran por periodos mensuales automáticos al medio seleccionado de forma segura.' },
      { title: '4. Uso Personalizado', content: 'Los sistemas de visualizaciones de MoreStream están exclusivamente autorizados para uso en hogares individuales.' }
    ],
    privacy: [
      { title: '1. Manejo de Datos', content: 'Guardamos puntuaciones otorgadas por el espectador y progreso de reproducción sólo para optimizar listas de películas.' },
      { title: '2. Seguridad Local', content: 'Tu perfil y progreso son registrados localmente usando tecnologías localStorage para un inicio ultra rápido.' },
      { title: '3. Terceras Partes', content: 'No vendemos, transmitimos ni exponemos datos privados de tu cuenta ni listas de visualización a agencias comerciales externas.' }
    ]
  }
};

export default function Footer() {
  const { language, changeLanguage } = useLanguage();
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<'faq' | 'help' | 'terms' | 'privacy' | null>(null);
  
  // Simulated Help Center Contact Form State
  const [contactForm, setContactForm] = useState({ email: '', subject: '', message: '' });
  const [isSending, setIsSending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const t = TRANSLATIONS[language] || TRANSLATIONS['Português'];
  const modalData = MODAL_CONTENT[language] || MODAL_CONTENT['Português'];

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsLangDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle escape key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveModal(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (activeModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [activeModal]);

  const handleLangSelect = (lang: LanguageType) => {
    changeLanguage(lang);
    setIsLangDropdownOpen(false);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.email || !contactForm.message) return;
    
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setIsSuccess(true);
      setContactForm({ email: '', subject: '', message: '' });
      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    }, 1200);
  };

  const openModal = (id: 'faq' | 'help' | 'terms' | 'privacy', e: React.MouseEvent) => {
    e.preventDefault();
    setActiveModal(id);
  };

  return (
    <>
      <footer id="app-footer" className="w-full bg-black/60 border-t border-white/5 py-12 px-6 md:px-12 mt-auto text-text-secondary select-none">
        <div className="w-full flex flex-col gap-8">
          
          {/* Contact info / Questions */}
          <div className="text-sm">
            <a href="tel:08005918943" className="hover:underline cursor-pointer transition-colors text-text-secondary hover:text-white">
              {t.phone}
            </a>
          </div>

          {/* Minimalized Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs max-w-2xl">
            <button 
              onClick={(e) => openModal('faq', e)}
              className="text-left hover:underline hover:text-white transition-colors cursor-pointer focus:outline-none"
            >
              {t.faq}
            </button>
            <button 
              onClick={(e) => openModal('help', e)}
              className="text-left hover:underline hover:text-white transition-colors cursor-pointer focus:outline-none"
            >
              {t.help}
            </button>
            <button 
              onClick={(e) => openModal('terms', e)}
              className="text-left hover:underline hover:text-white transition-colors cursor-pointer focus:outline-none"
            >
              {t.terms}
            </button>
            <button 
              onClick={(e) => openModal('privacy', e)}
              className="text-left hover:underline hover:text-white transition-colors cursor-pointer focus:outline-none"
            >
              {t.privacy}
            </button>
          </div>

          {/* Language selector dropdown */}
          <div className="relative inline-block text-left self-start" ref={dropdownRef}>
            <button 
              id="lang-selector-btn"
              onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
              className="flex items-center gap-2 px-3.5 py-1.5 bg-black/40 border border-white/10 rounded-md hover:bg-white/5 text-xs text-white transition-colors focus:ring-1 focus:ring-brand focus:outline-none"
              type="button"
            >
              <Globe className="w-3.5 h-3.5 text-text-secondary" />
              <span className="font-medium">{language}</span>
              <ChevronDown className="w-3.5 h-3.5 text-text-secondary" />
            </button>

            {isLangDropdownOpen && (
              <div className="absolute bottom-full left-0 mb-1 w-32 rounded-md bg-zinc-900 border border-white/15 shadow-xl ring-1 ring-black ring-opacity-5 focus:outline-none z-50">
                <div className="py-1">
                  {(['Português', 'English', 'Español'] as LanguageType[]).map((lang) => (
                    <button
                      key={lang}
                      onClick={() => handleLangSelect(lang)}
                      className={`block w-full text-left px-4 py-2 text-xs transition-colors hover:bg-white/10 ${lang === language ? 'text-brand font-medium' : 'text-text-secondary hover:text-white'}`}
                      type="button"
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Brand & Footer notice */}
          <div className="flex flex-col gap-2 pt-4 border-t border-white/5">
            <div className="text-xs text-white/50 flex items-center gap-1.5 font-medium">
              <span>{t.region}</span>
              <span className="w-1 h-1 rounded-full bg-white/20"></span>
              <span>&copy; {new Date().getFullYear()}</span>
              <span className="w-1 h-1 rounded-full bg-white/20 mx-1"></span>
              <a href="/admin/login" className="hover:text-brand transition-colors text-[10px] uppercase tracking-wider">
                Admin Area
              </a>
            </div>
            <p className="text-[10px] text-text-secondary max-w-xl leading-relaxed font-sans">
              {t.recaptcha}
            </p>
          </div>

        </div>
      </footer>

      {/* Dynamic Animated Modal Panel */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            
            {/* Backdrop Blur Overlayer */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModal(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className="relative w-full max-w-2xl bg-zinc-950 border border-white/10 rounded-2xl p-6 md:p-8 max-h-[85vh] overflow-y-auto shadow-2xl z-10 font-sans custom-scrollbar"
            >
              
              {/* Close Button */}
              <button 
                onClick={() => setActiveModal(null)}
                className="absolute top-4 right-4 md:top-6 md:right-6 p-1.5 text-text-secondary hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-all"
                title={t.close}
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Body: FAQ */}
              {activeModal === 'faq' && (
                <div className="space-y-6">
                  <div className="border-b border-white/10 pb-4">
                    <h3 className="text-xl md:text-2xl font-serif text-white flex items-center gap-2">
                      <HelpCircle className="w-6 h-6 text-brand" />
                      {t.faqTitle}
                    </h3>
                  </div>
                  <div className="space-y-4">
                    {modalData.faq?.map((item, index) => (
                      <div key={index} className="p-4 bg-white/5 rounded-xl border border-white/5">
                        <h4 className="font-semibold text-white/95 text-sm md:text-base mb-1.5 flex items-start gap-2">
                          <span className="text-brand font-serif font-bold font-mono">Q.</span>
                          <span>{item.q}</span>
                        </h4>
                        <p className="text-xs md:text-sm text-text-secondary pl-5 leading-relaxed">
                          {item.a}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Modal Body: HELP CENTER */}
              {activeModal === 'help' && (
                <div className="space-y-6">
                  <div className="border-b border-white/10 pb-4">
                    <h3 className="text-xl md:text-2xl font-serif text-white flex items-center gap-2">
                      <MessageSquare className="w-6 h-6 text-brand" />
                      {t.helpTitle}
                    </h3>
                  </div>

                  {/* Hot Support Info Box */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 bg-white/5 border border-white/5 rounded-xl flex items-center gap-3">
                      <div className="p-2.5 bg-brand/10 text-brand rounded-full">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs text-text-secondary">Suporte Telefônico</div>
                        <div className="text-sm font-semibold text-white">0800 591 8943</div>
                      </div>
                    </div>
                    <div className="p-4 bg-white/5 border border-white/5 rounded-xl flex items-center gap-3">
                      <div className="p-2.5 bg-brand/10 text-brand rounded-full">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs text-text-secondary font-sans">E-mail Oficial</div>
                        <div className="text-sm font-semibold text-white">suporte@morestream.pt</div>
                      </div>
                    </div>
                  </div>

                  {/* Interactive Contact Form */}
                  <div className="pt-2">
                    <p className="text-sm text-white font-medium mb-3">{t.contactSupport}</p>
                    
                    <AnimatePresence mode="wait">
                      {isSuccess ? (
                        <motion.div 
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          className="p-5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-center space-y-2"
                        >
                          <CheckCircle className="w-10 h-10 text-emerald-500 mx-auto" />
                          <h4 className="text-emerald-400 font-semibold text-sm">Enviado com sucesso!</h4>
                          <p className="text-xs text-text-secondary max-w-sm mx-auto">{t.emailSentSuccess}</p>
                        </motion.div>
                      ) : (
                        <motion.form 
                          onSubmit={handleContactSubmit}
                          className="space-y-3.5"
                          initial={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                        >
                          <div>
                            <label className="block text-xs uppercase tracking-wider text-text-secondary mb-1">E-mail</label>
                            <input 
                              type="email" 
                              required
                              value={contactForm.email}
                              onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                              placeholder={t.emailPlaceholder}
                              className="w-full bg-zinc-900 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-white/35 focus:ring-1 focus:ring-brand focus:border-brand focus:outline-none transition-colors"
                            />
                          </div>
                          <div>
                            <label className="block text-xs uppercase tracking-wider text-text-secondary mb-1">{t.subject}</label>
                            <input 
                              type="text"
                              value={contactForm.subject}
                              onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                              placeholder={t.subjectPlaceholder}
                              className="w-full bg-zinc-900 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-white/35 focus:ring-1 focus:ring-brand focus:border-brand focus:outline-none transition-colors"
                            />
                          </div>
                          <div>
                            <label className="block text-xs uppercase tracking-wider text-text-secondary mb-1">{t.message}</label>
                            <textarea
                              required
                              rows={3}
                              value={contactForm.message}
                              onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                              placeholder={t.messagePlaceholder}
                              className="w-full bg-zinc-900 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-white/35 focus:ring-1 focus:ring-brand focus:border-brand focus:outline-none transition-colors resize-none"
                            />
                          </div>
                          <button
                            type="submit"
                            disabled={isSending}
                            className="w-full bg-brand text-white font-semibold rounded-lg py-2.5 hover:bg-brand/90 transition-colors text-sm flex items-center justify-center gap-2 active:scale-[0.99] disabled:opacity-50"
                          >
                            {isSending ? (
                              <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                              </svg>
                            ) : null}
                            <span>{t.sendMessage}</span>
                          </button>
                        </motion.form>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              )}

              {/* Modal Body: TERMS OF USE */}
              {activeModal === 'terms' && (
                <div className="space-y-6">
                  <div className="border-b border-white/10 pb-4">
                    <h3 className="text-xl md:text-2xl font-serif text-white">
                      {t.termsTitle}
                    </h3>
                  </div>
                  <div className="space-y-4 text-xs md:text-sm text-text-secondary leading-relaxed">
                    {modalData.terms?.map((sec, index) => (
                      <div key={index} className="space-y-1">
                        <h4 className="font-semibold text-white/95 text-sm">{sec.title}</h4>
                        <p>{sec.content}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Modal Body: PRIVACY */}
              {activeModal === 'privacy' && (
                <div className="space-y-6">
                  <div className="border-b border-white/10 pb-4">
                    <h3 className="text-xl md:text-2xl font-serif text-white">
                      {t.privacyTitle}
                    </h3>
                  </div>
                  <div className="space-y-4 text-xs md:text-sm text-text-secondary leading-relaxed">
                    {modalData.privacy?.map((sec, index) => (
                      <div key={index} className="space-y-1">
                        <h4 className="font-semibold text-white/95 text-sm">{sec.title}</h4>
                        <p>{sec.content}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Close Bottom Area */}
              <div className="mt-8 border-t border-white/10 pt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="px-5 py-2 hover:bg-white/5 border border-white/10 hover:border-white/20 text-white rounded-lg text-sm font-semibold transition-all focus:outline-none"
                >
                  {t.close}
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
