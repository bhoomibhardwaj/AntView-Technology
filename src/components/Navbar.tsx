/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Menu, X, ShieldAlert, Award, Radio } from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  isLoggedIn: boolean;
  currentUser: any;
  onLogout: () => void;
  openPortal: () => void;
}

export default function Navbar({
  currentTab,
  setCurrentTab,
  isLoggedIn,
  currentUser,
  onLogout,
  openPortal
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'careers', label: 'Careers' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id: string) => {
    setCurrentTab(id);
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#09090b]/90 backdrop-blur-md border-b border-red-950/20 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand Title */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => handleNavClick('home')}>
            <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-red-600 to-black p-[1.5px]">
              <div className="w-full h-full bg-[#121214] rounded-lg flex items-center justify-center">
                <span className="text-red-500 font-extrabold text-xl tracking-tighter">A</span>
              </div>
              <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-red-600 rounded-full flex items-center justify-center border-2 border-[#09090b]">
                <Radio className="w-2 h-2 text-white animate-pulse" />
              </div>
            </div>
            
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-wider text-white uppercase font-sans">
                ANTVIEW
              </span>
              <span className="text-[10px] text-gray-500 tracking-widest font-mono uppercase">
                TECHNOLOGIES
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-2">
            {navItems.map((item) => {
              const isActive = currentTab === item.id;
              
              // Custom styles for Careers (index 4) and Contact (index 5)
              if (item.id === 'careers') {
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`px-4 py-2 text-sm font-medium rounded-md transition-all duration-300 relative flex items-center space-x-1.5 ${
                      isActive
                        ? 'text-red-400 bg-red-950/20 shadow-[0_0_15px_rgba(239,68,68,0.07)] border border-red-900/30'
                        : 'text-zinc-300 hover:text-white border border-transparent hover:border-red-950/20 hover:bg-zinc-900/40'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                    </span>
                    {isActive && (
                      <span 
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-[2px] bg-red-600 rounded-full" 
                      />
                    )}
                  </button>
                );
              }

              if (item.id === 'contact') {
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`px-4 py-1.5 text-sm font-semibold rounded-full transition-all duration-300 relative ${
                      isActive
                        ? 'text-white bg-red-600 border border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.25)]'
                        : 'text-zinc-300 border border-zinc-800 hover:border-red-800/60 hover:text-white hover:bg-zinc-900/50'
                    }`}
                  >
                    <span>{item.label}</span>
                  </button>
                );
              }

              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-all duration-300 relative ${
                    isActive
                      ? 'text-red-500 bg-red-950/10'
                      : 'text-gray-400 hover:text-white hover:bg-zinc-900/50'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span 
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-[2px] bg-red-600 rounded-full" 
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Call to Actions & Portal Button */}
          <div className="hidden md:flex items-center space-x-4">
            {isLoggedIn ? (
              <div className="flex items-center space-x-3">
                <div className="flex flex-col text-right">
                  <span className="text-xs text-silver-light font-medium text-gray-300">{currentUser.name}</span>
                  <span className="text-[10px] font-mono text-red-500 uppercase">{currentUser.role} portal</span>
                </div>
                
                <button
                  onClick={openPortal}
                  className="px-4 py-2 border border-red-800/40 text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-red-950/40 to-black hover:from-red-900/60 transition-all rounded-md flex items-center space-x-1.5"
                >
                  <Award className="w-3.5 h-3.5 text-red-500" />
                  <span>Dashboard</span>
                </button>

                <button
                  onClick={onLogout}
                  className="px-3 py-1.5 border border-zinc-800 text-[11px] font-medium text-gray-400 hover:text-white hover:bg-zinc-900/80 transition-all rounded"
                >
                  Log out
                </button>
              </div>
            ) : (
              <button
                onClick={openPortal}
                className="px-5 py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase tracking-widest shadow-lg shadow-red-900/20 hover:scale-[1.02] transition-all cursor-pointer"
              >
                CTO Portal login
              </button>
            )}
          </div>

          {/* Mobile Menu Action Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-gray-400 hover:text-white hover:bg-zinc-900 transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer menu */}
      {isOpen && (
        <div className="md:hidden bg-[#0c0c0e] border-t border-zinc-900 px-4 pt-3 pb-6 space-y-2 animate-fade-in">
          {navItems.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left px-4 py-3 rounded-md text-base font-medium transition-all ${
                  isActive
                    ? 'text-red-500 bg-red-950/20 border-l-4 border-red-600'
                    : 'text-gray-300 hover:text-white hover:bg-zinc-900/40'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          
          <div className="pt-4 border-t border-zinc-950">
            {isLoggedIn ? (
              <div className="space-y-3">
                <div className="px-4 py-2 bg-zinc-950/40 rounded-lg flex justify-between items-center">
                  <div>
                    <p className="text-sm font-semibold text-white">{currentUser.name}</p>
                    <p className="text-xs text-gray-500 font-mono uppercase">{currentUser.role}</p>
                  </div>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                </div>
                
                <button
                  onClick={() => {
                    openPortal();
                    setIsOpen(false);
                  }}
                  className="w-full text-center px-4 py-3 bg-red-950/40 border border-red-800 text-sm font-bold uppercase tracking-widest text-white rounded-md"
                >
                  Enter CTO Hub
                </button>
                
                <button
                  onClick={() => {
                    onLogout();
                    setIsOpen(false);
                  }}
                  className="w-full text-center px-4 py-2 text-sm text-zinc-400 hover:text-white border border-zinc-800 rounded-md"
                >
                  Log Out
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  openPortal();
                  setIsOpen(false);
                }}
                className="w-full text-center px-4 py-3 bg-red-600 hover:bg-red-700 text-sm font-bold uppercase tracking-widest text-white rounded-lg shadow-lg shadow-red-950/30"
              >
                CTO Portal login
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
