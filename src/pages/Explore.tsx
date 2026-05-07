import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { mockProducts } from '@/lib/mockData';
import { Search, Filter, ShoppingBag } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/useToast';
import { motion } from 'framer-motion';

export default function Explore() {
  const { showToast } = useToast();

  return (
    <div className="flex flex-col min-h-full">
      {/* Espresso Top Section */}
      <section className="px-6 md:px-10 pt-12 pb-20 space-y-12">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <p className="text-accent/60 font-medium text-[10px] tracking-[0.4em] uppercase mb-4">MARKETPLACE</p>
            <h1 className="font-serif text-5xl md:text-7xl font-black italic text-champagne tracking-tighter">Explore.</h1>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex gap-3 max-w-sm w-full"
          >
            <div className="relative flex-1 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-accent/30 group-focus-within:text-accent transition-colors" size={18} />
              <Input 
                className="pl-12 h-14 bg-white/5 border-white/5 focus:border-accent/40 rounded-[20px] text-champagne placeholder:text-white/20 text-sm font-medium transition-all" 
                placeholder="Search systems..." 
              />
            </div>
            <button 
              onClick={() => showToast("Filters Restricted.", "info")}
              className="h-14 w-14 bg-accent/10 border border-accent/10 rounded-[20px] flex items-center justify-center text-accent hover:bg-accent hover:text-primary transition-all"
            >
              <Filter size={20} strokeWidth={1.5} />
            </button>
          </motion.div>
        </header>
      </section>

      {/* Silk Feed Section */}
      <section className="silk-feed flex-1 px-6 md:px-10 pt-20 pb-32">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {mockProducts.map((product, i) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="group relative bg-white rounded-[40px] p-2 shadow-2xl hover:-translate-y-2 transition-all duration-700"
              >
                <div className="aspect-[5/4] overflow-hidden rounded-[32px] relative">
                  <img 
                    src={product.image_url} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-4 py-2 bg-primary/90 backdrop-blur-md text-[9px] font-bold text-accent rounded-full uppercase tracking-widest border border-white/10">
                      {product.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-serif text-2xl font-bold italic text-primary">{product.name}</h3>
                    <span className="font-mono text-sm font-bold text-primary/60">${product.price}</span>
                  </div>
                  <p className="text-xs text-primary/40 font-medium leading-[1.8] mb-8 font-sans">
                    {product.description}
                  </p>
                  
                  <button 
                    onClick={() => showToast(`Acquisition sequence initiated.`, "success")}
                    className="w-full h-14 bg-primary text-champagne font-bold text-[10px] uppercase tracking-[0.2em] rounded-2xl flex items-center justify-center gap-3 shadow-xl hover:scale-105 active:scale-95 transition-all"
                  >
                    <ShoppingBag size={18} strokeWidth={1.5} />
                    Acquire Logic
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
