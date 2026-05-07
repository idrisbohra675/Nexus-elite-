import React from 'react';
import { NavLink } from 'react-router-dom';
import { cn } from '@/lib/utils';

export function Navbar() {
  const navItems = [
    { name: 'HOME', href: '/' },
    { name: 'EXPLORE', href: '/explore' },
    { name: 'ACTIVITY', href: '/activity' },
    { name: 'PROFILE', href: '/profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-24 glass-nav z-50 flex items-center justify-center px-4 md:px-10">
      <div className="max-w-4xl w-full flex items-center justify-between">
        {navItems.map((item) => (
          <NavLink
            key={item.href}
            to={item.href}
            className={({ isActive }) =>
              cn(
                "text-[10px] md:text-xs font-bold tracking-[0.3em] transition-all duration-500 hover:text-accent",
                isActive ? "text-accent" : "text-champagne/40"
              )
            }
          >
            {item.name}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
