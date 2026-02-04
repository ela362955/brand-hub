import React, { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Globe } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Language } from '@/lib/translations';

const Navbar = () => {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const navItems = [
    { name: t.nav.home, path: '/' },
    { name: "講師陣容", path: '/lecturers' },
    { name: "靈魂故事", path: '/stories' },
    { name: t.nav.trends, path: '/trends' },
    { name: t.nav.totems, path: '/totems' },
    { name: t.nav.student, path: '/student/orders' },
  ];

  const toggleLanguage = () => {
    const langs: Language[] = ['zh-TW', 'en', 'ja'];
    const currentIndex = langs.indexOf(language);
    const nextIndex = (currentIndex + 1) % langs.length;
    setLanguage(langs[nextIndex]);
  };

  const getLangLabel = (lang: Language) => {
    switch (lang) {
      case 'zh-TW': return '繁';
      case 'en': return 'EN';
      case 'ja': return '日';
    }
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 px-4 md:px-6 py-4"
    >
      <div className="container mx-auto">
        <div className="glass-card rounded-full px-6 md:px-8 py-4 flex items-center justify-between backdrop-blur-2xl bg-white/40 border-white/50 shadow-sm hover:shadow-md transition-shadow duration-300 relative z-50">
          <Link href="/">
            <a className="text-xl md:text-2xl font-serif font-bold text-foreground tracking-wider flex items-center gap-3 group">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary/70 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-secondary"></span>
              </span>
              <span className="group-hover:text-primary transition-colors">靈域共創局</span>
            </a>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <a className={cn(
                  "text-sm font-medium transition-all duration-300 hover:text-primary relative group py-2",
                  location === item.path ? "text-primary font-bold" : "text-muted-foreground"
                )}>
                  {item.name}
                  <span className={cn(
                    "absolute bottom-0 left-0 w-0 h-0.5 bg-secondary transition-all duration-300 group-hover:w-full rounded-full",
                    location === item.path ? "w-full" : ""
                  )}></span>
                </a>
              </Link>
            ))}

            <div className="w-px h-4 bg-foreground/10 mx-2"></div>

            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/40 hover:bg-white/80 transition-all text-sm font-medium text-foreground/80 hover:shadow-sm border border-transparent hover:border-white/50"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{getLangLabel(language)}</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/40 text-xs font-medium text-foreground/80"
            >
              <Globe className="w-3 h-3" />
              <span>{getLangLabel(language)}</span>
            </button>
            <button
              className="text-foreground/80 hover:text-primary transition-colors p-1"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-4 right-4 mt-2 p-4 rounded-2xl glass-card bg-white/90 backdrop-blur-xl border border-white/50 shadow-xl md:hidden flex flex-col gap-2 z-40"
            >
              {navItems.map((item) => (
                <Link key={item.path} href={item.path}>
                  <a
                    className={cn(
                      "block px-4 py-3 rounded-xl text-center font-medium transition-colors",
                      location === item.path
                        ? "bg-primary/10 text-primary"
                        : "text-foreground/80 hover:bg-white/50"
                    )}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </a>
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 mt-20 border-t border-white/20 bg-slate-50">
      <div className="container mx-auto px-6 text-center">
        <h3 className="font-serif text-xl font-bold mb-4 text-slate-800">靈域共創局</h3>
        <p className="text-slate-500 text-sm mb-8 max-w-md mx-auto">
          連結全球靈性智慧與科技數據的橋樑<br />
          Copyright © 2026 靈域共創局. All Rights Reserved.
        </p>
        <div className="flex justify-center gap-6 text-sm text-slate-400">
          <Link href="/privacy"><a className="hover:text-primary transition-colors">隱私權政策</a></Link>
          <Link href="/terms"><a className="hover:text-primary transition-colors">使用條款</a></Link>
          <a href="mailto:contact@soul-realm.com" className="hover:text-primary transition-colors">聯絡我們</a>
        </div>
      </div>
    </footer>
  );
};

interface LayoutProps {
  children: React.ReactNode;
  className?: string; // Allow custom background styles
}

const Layout: React.FC<LayoutProps> = ({ children, className }) => {
  return (
    <div className={cn("min-h-screen flex flex-col overflow-x-hidden", className)}>
      <Navbar />
      <main className="flex-grow pt-28">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
