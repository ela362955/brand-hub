import React from 'react';
import Layout from '@/components/Layout';
import GlassCard from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { Compass, Home } from 'lucide-react';

const NotFound = () => {
  return (
    <Layout>
      <div className="min-h-[85vh] flex items-center justify-center px-4 relative overflow-hidden bg-[#0a0a0a]">
        {/* Cosmos Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-900/20 rounded-full blur-[120px] animate-pulse" style={{ animationDuration: '4s' }} />
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-indigo-900/20 rounded-full blur-[100px] animate-pulse" style={{ animationDuration: '6s' }} />
          {/* Stars */}
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="absolute bg-white rounded-full opacity-60 animate-twinkle"
              style={{
                width: Math.random() * 2 + 1 + 'px',
                height: Math.random() * 2 + 1 + 'px',
                top: Math.random() * 100 + '%',
                left: Math.random() * 100 + '%',
                animationDelay: Math.random() * 5 + 's',
                animationDuration: Math.random() * 3 + 2 + 's'
              }}
            />
          ))}
        </div>

        <div className="relative z-10 text-center max-w-lg mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-[150px] font-serif font-bold leading-none text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 opacity-80 select-none">
              404
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">
              迷失在靈魂數據流中？
            </h2>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              您要尋找的頁面似乎尚未顯化在目前的維度。
              <br />
              別擔心，所有的迷路都是回歸的前奏。
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/">
                <Button className="h-12 px-8 rounded-full bg-white text-black hover:bg-gray-200 transition-colors font-bold text-lg flex items-center gap-2">
                  <Home className="w-5 h-5" />
                  返回首頁
                </Button>
              </Link>
              <Link href="/trends">
                <Button variant="outline" className="h-12 px-8 rounded-full border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white transition-colors text-lg flex items-center gap-2">
                  <Compass className="w-5 h-5" />
                  探索趨勢
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default NotFound;
