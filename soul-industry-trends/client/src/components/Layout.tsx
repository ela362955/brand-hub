import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Globe, ChevronDown, User, Instagram, Facebook, Youtube, Mail, ShoppingCart, LogOut } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import { Language } from '@/lib/translations';

const LoginButton = ({ t }: { t: any }) => {
  const [userName, setUserName] = React.useState<string | null>(null);

  useEffect(() => {
    const name = localStorage.getItem('soul_user_name');
    setUserName(name);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('soul_user_name');
    localStorage.removeItem('soul_user_role');
    localStorage.removeItem('soul_user_profile');
    window.location.href = '/';
  };

  if (userName) {
    return (
      <div className="flex items-center gap-3">
        <Link href="/dashboard" className="px-6 py-2.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold hover:bg-amber-200 transition-all shadow-sm tracking-widest flex items-center gap-2">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          {userName}
        </Link>
        <button
          onClick={handleLogout}
          className="p-2.5 rounded-full bg-slate-100 text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all"
          title="登出"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <Link href="/login" className="px-6 py-2.5 rounded-full bg-slate-900 text-white text-xs font-bold hover:bg-amber-600 transition-all shadow-md tracking-widest uppercase">
      {t.nav.login}
    </Link>
  );
};

// Cart Badge Component
const CartBadge = () => {
  const { totalItems } = useCart();
  if (totalItems === 0) return null;
  return (
    <span className="absolute -top-2 -right-2 w-5 h-5 bg-amber-600 text-white text-xs font-bold rounded-full flex items-center justify-center">
      {totalItems > 9 ? '9+' : totalItems}
    </span>
  );
};

const Navbar = () => {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: t.nav.home, path: '/' },
    { name: t.nav.trends, path: '/trends' },
    {
      name: t.nav.quiz,
      path: '#',
      children: [
        { name: t.nav.soulAttributeTest, path: 'https://l2-mirror-crown.kit.com/04fce1bc62' },
        { name: t.nav.multidimensionalTest, path: '/quiz' },
        { name: t.nav.totems, path: '/totems' },
        { name: t.nav.compatibility, path: '/compatibility' },
      ]
    },
    {
      name: t.nav.products,
      path: '/products',
      children: [
        { name: '服務總覽 (Overview)', path: '/products' },
        { name: '1. 覺醒 (Awakening)', path: '/products#courses' },
        { name: '2. 療癒 (Healing)', path: '/products#hot' },
        { name: '3. 顯化 (Manifesting)', path: '/products#tools' },
        { name: '4. 定位 (Positioning)', path: '/consultation' },
      ]
    },
    {
      name: t.nav.aboutUs,
      path: '#',
      children: [
        { name: t.nav.brandStory, path: '/about' },
        { name: t.nav.faculty, path: '/lecturers' },
        { name: t.nav.news, path: '/news' },
      ]
    },
  ];

  const toggleLanguage = () => {
    const langs: Language[] = ['zh-TW', 'en', 'ja'];
    const currentIndex = langs.indexOf(language);
    const nextIndex = (currentIndex + 1) % langs.length;
    setLanguage(langs[nextIndex]);
  };

  const getLangLabel = (lang: Language) => {
    switch (lang) {
      case 'zh-TW': return '繁體中文';
      case 'en': return 'English';
      case 'ja': return '日本語';
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled ? "py-2 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm" : "py-6 bg-transparent"
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo - Editorial Style */}
        <Link href="/" className="group flex items-center gap-3">
          <span className={cn(
            "text-2xl font-serif font-bold tracking-widest uppercase transition-colors",
            scrolled ? "text-slate-900" : "text-slate-900"
          )}>
            Soul<span className="text-purple-600 italic">Trends</span>
          </span>
        </Link>

        {/* Desktop Menu - Clean & Minimal */}
        <div className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <div
              key={item.name}
              className="relative group"
              onMouseEnter={() => setActiveDropdown(item.name)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              {item.children ? (
                <button className={cn(
                  "text-sm font-medium tracking-wide uppercase transition-all flex items-center gap-1 hover:text-purple-600",
                  location.startsWith(item.path) && item.path !== '#' ? "text-purple-600" : "text-slate-600"
                )}>
                  {item.name}
                  <ChevronDown className="w-3 h-3 opacity-50 group-hover:rotate-180 transition-transform" />
                </button>
              ) : (
                <Link href={item.path} className={cn(
                  "text-sm font-medium tracking-wide uppercase transition-all hover:text-purple-600 relative",
                  location === item.path ? "text-purple-600" : "text-slate-600"
                )}>
                  {item.name}
                  {location === item.path && (
                    <motion.span layoutId="underline" className="absolute -bottom-2 left-0 w-full h-[2px] bg-purple-600" />
                  )}
                </Link>
              )}

              {/* Mega Menu Dropdown */}
              <AnimatePresence>
                {activeDropdown === item.name && item.children && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className="absolute top-full -left-4 pt-6"
                  >
                    <div className="bg-white/95 backdrop-blur-xl p-4 rounded-lg shadow-2xl border border-amber-100 min-w-[200px]">
                      {item.children.map((subItem) => {
                        if (subItem.path.startsWith('http')) {
                          return (
                            <a
                              key={subItem.path}
                              href={subItem.path}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block px-4 py-3 text-sm text-stone-600 hover:text-amber-700 hover:bg-amber-50/50 rounded-md transition-colors"
                            >
                              {subItem.name}
                            </a>
                          );
                        }
                        if (subItem.path.includes('#')) {
                          return (
                            <a
                              key={subItem.path}
                              href={subItem.path}
                              className="block px-4 py-3 text-sm text-stone-600 hover:text-amber-700 hover:bg-amber-50/50 rounded-md transition-colors"
                            >
                              {subItem.name}
                            </a>
                          );
                        }
                        return (
                          <Link key={subItem.path} href={subItem.path} className="block px-4 py-3 text-sm text-stone-600 hover:text-amber-700 hover:bg-amber-50/50 rounded-md transition-colors">
                            {subItem.name}
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-6">
          {/* Cart Icon */}
          <Link href="/cart" className="relative text-stone-500 hover:text-amber-700 transition-colors">
            <ShoppingCart className="w-5 h-5" />
            <CartBadge />
          </Link>

          <button
            onClick={toggleLanguage}
            className="text-xs font-medium text-stone-500 hover:text-amber-700 uppercase tracking-widest transition-colors flex items-center gap-2"
          >
            <Globe className="w-3 h-3" />
            {getLangLabel(language)}
          </button>

          <LoginButton t={t} />
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-stone-800"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "100vh", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="fixed inset-0 top-[60px] bg-amber-50/95 backdrop-blur-xl z-40 overflow-y-auto"
          >
            <div className="p-8 flex flex-col gap-6">
              {navItems.map((item) => (
                <div key={item.name} className="border-b border-amber-100 pb-4">
                  {item.children ? (
                    <>
                      <div className="text-lg font-serif font-bold text-stone-900 mb-4">{item.name}</div>
                      <div className="pl-4 space-y-4">
                        {item.children.map(subItem => {
                          if (subItem.path.startsWith('http')) {
                            return (
                              <a
                                key={subItem.path}
                                href={subItem.path}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block text-stone-600 hover:text-amber-700"
                                onClick={() => setIsMobileMenuOpen(false)}
                              >
                                {subItem.name}
                              </a>
                            );
                          }
                          if (subItem.path.includes('#')) {
                            return (
                              <a
                                key={subItem.path}
                                href={subItem.path}
                                className="block text-stone-600 hover:text-amber-700"
                                onClick={() => setIsMobileMenuOpen(false)}
                              >
                                {subItem.name}
                              </a>
                            );
                          }
                          return (
                            <Link key={subItem.path} href={subItem.path} className="block text-stone-600 hover:text-amber-700" onClick={() => setIsMobileMenuOpen(false)}>
                              {subItem.name}
                            </Link>
                          );
                        })}
                      </div>
                    </>
                  ) : (
                    <Link href={item.path} className="text-lg font-serif font-bold text-stone-900 block" onClick={() => setIsMobileMenuOpen(false)}>
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
              <div className="mt-8">
                <Link href="/login" className="block w-full py-4 bg-slate-900 text-white text-center rounded-full font-bold uppercase tracking-widest">
                  {t.nav.login} & Join
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav >
  );
};

const Footer = () => {
  return (
    <footer className="bg-stone-50 text-stone-600 pt-24 pb-12 border-t border-stone-200">
      <div className="container mx-auto px-6">

        {/* Authority Section (As seen in...) */}
        <div className="mb-20 text-center opacity-60 grayscale hover:grayscale-0 transition-all duration-700">
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-8 text-stone-400">Trusted By Leading Wellness Platforms</p>
          <div className="flex flex-wrap justify-center gap-12 md:gap-24 items-center">
            {/* Text Placeholders for Logos matching the "Top 10" aesthetic */}
            <span className="font-serif text-xl font-bold italic text-stone-400 hover:text-amber-800 transition-colors">VOGUE</span>
            <span className="font-serif text-xl font-bold text-stone-400 hover:text-amber-800 transition-colors">Forbes</span>
            <span className="font-serif text-xl font-bold tracking-tighter text-stone-400 hover:text-amber-800 transition-colors">mindbodygreen</span>
            <span className="font-serif text-xl font-bold italic text-stone-400 hover:text-amber-800 transition-colors">Goop</span>
            <span className="font-serif text-xl font-bold tracking-widest text-stone-400 hover:text-amber-800 transition-colors">ELLE</span>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="md:col-span-1">
            <Link href="/" className="text-2xl font-serif font-bold text-slate-900 mb-6 block">Soul<span className="italic text-amber-600">Trends</span></Link>
            <p className="text-sm leading-relaxed mb-6 text-stone-600">
              Empowering your soul's journey through data, science, and ancient wisdom.
              <br /><br />
              連結科技與靈性的橋樑，為新時代的靈魂提供最落地的導航。
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white border border-stone-200 flex items-center justify-center hover:bg-amber-600 hover:text-white hover:border-amber-600 transition-all text-stone-400">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-xs">Discover</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="/quiz" className="hover:text-amber-600 transition-colors">多維度測驗 (付費)</Link></li>
              <li><Link href="/consult" className="hover:text-amber-600 transition-colors">個人諮詢 (Consultation)</Link></li>
              <li><Link href="/products" className="hover:text-amber-600 transition-colors">線上課程 (Masterclasses)</Link></li>
              <li><Link href="/retreats" className="hover:text-amber-600 transition-colors">實體工作坊 (Retreats)</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-xs">Community</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="/ambassadors" className="hover:text-amber-600 transition-colors">成為推廣大使</Link></li>
              <li><Link href="/lecturers" className="hover:text-amber-600 transition-colors">講師招募</Link></li>
              <li><Link href="/gift-cards" className="hover:text-amber-600 transition-colors">分享愛 (Gift Cards)</Link></li>
              <li><Link href="/impact" className="hover:text-amber-600 transition-colors">社會影響力</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-xs">Stay Connected</h4>
            <p className="text-sm mb-4 text-stone-600">加入每週靈魂週報，接收專屬的能量指引。</p>
            <div className="flex bg-white p-1 rounded-full border border-stone-200 focus-within:border-amber-400 transition-colors">
              <input type="email" placeholder="Your Email" className="flex-grow px-4 py-2 bg-transparent text-sm focus:outline-none" />
              <button className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center hover:bg-amber-600 transition-colors">
                <Mail size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-stone-200 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-stone-400">
          <p>&copy; 2026 Soul Industry Trends. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-stone-600">Privacy Policy</a>
            <a href="#" className="hover:text-stone-600">Terms of Service</a>
            <a href="#" className="hover:text-stone-600">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-[#fffdf5] text-slate-900 font-sans selection:bg-purple-100 selection:text-purple-900">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
