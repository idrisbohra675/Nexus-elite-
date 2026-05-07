import React from 'react';
import { motion } from 'framer-motion';
import { NotificationCenter } from '../notifications/NotificationCenter';
import { Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Header() {
  return (
    <header className="relative w-full px-6 md:px-10 py-8 flex items-center justify-between z-50">
      <Link to="/" className="flex items-center gap-3 group">
        <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center text-white shadow-lg shadow-accent/20 transition-transform">
          <Sparkles size={20} />
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] items-center font-bold text-accent tracking-[0.4em] uppercase leading-none">Nexus</span>
          <span className="font-serif text-lg font-bold text-champagne italic leading-none">Elite</span>
        </div>
      </Link>

      <div className="">
        <NotificationCenter />
      </div>
    </header>
  );
}
