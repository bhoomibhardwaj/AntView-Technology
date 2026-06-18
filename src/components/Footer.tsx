/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldCheck, Mail, Globe, MapPin, ExternalLink } from 'lucide-react';

interface FooterProps {
  setCurrentTab: (tab: string) => void;
  openPortal: () => void;
}

export default function Footer({ setCurrentTab, openPortal }: FooterProps) {
  return (
    <footer className="bg-[#050507] border-t border-zinc-900 text-gray-400 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Brand block */}
          <div className="md:col-span-1.5 space-y-4">
            <div className="flex items-center space-x-3">
              <span className="text-xl font-bold tracking-wider text-white uppercase font-sans">
                ANTVIEW <span className="text-red-600">.</span>
              </span>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed max-w-sm">
              Dedicated technology and development agency operating under the Quantum Labs ecosystem. We build premium digital solutions, combining cutting-edge engineering with purposeful design.
            </p>
            <div className="flex items-center space-x-2 text-[10px] text-zinc-500 font-mono">
              <ShieldCheck className="w-3.5 h-3.5 text-red-500" />
              <span>HANDBOOK AUTHORIZED PARTNER • 2026</span>
            </div>
          </div>

          {/* Quick links block */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">Ecosystem</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button 
                  onClick={() => setCurrentTab('about')} 
                  className="hover:text-red-500 transition-colors text-left"
                >
                  About Quantum Labs
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentTab('services')} 
                  className="hover:text-red-500 transition-colors text-left"
                >
                  Agency Services
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentTab('portfolio')} 
                  className="hover:text-red-500 transition-colors text-left"
                >
                  Active Projects
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentTab('careers')} 
                  className="hover:text-red-500 transition-colors text-left"
                >
                  Join the Team
                </button>
              </li>
            </ul>
          </div>

          {/* Assessment Challenge Quick access */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">CTO Challenge</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button 
                  onClick={openPortal} 
                  className="hover:text-red-500 text-left flex items-center space-x-1"
                >
                  <span>Candidate Portal Login</span>
                  <ExternalLink className="w-2.5 h-2.5 text-zinc-500" />
                </button>
              </li>
              <li>
                <span className="text-zinc-600 block">Founder: Kuwar Aman Maurya</span>
              </li>
              <li className="text-[11px] font-mono text-zinc-500 leading-tight">
                "A title is not given. It is earned."
              </li>
            </ul>
          </div>

          {/* Office addresses */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white font-sans">HQ Coordinates</h4>
            <ul className="space-y-2.5 text-xs text-gray-500">
              <li className="flex items-start space-x-2">
                <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                <span>Quantum Labs Hub, Singapore Sector 1</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                <span className="hover:text-white transition-colors cursor-pointer">leader@quantumlabs.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <Globe className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                <span className="hover:text-white transition-colors cursor-pointer">antview.tech</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-zinc-600">
          <div>
            &copy; {new Date().getFullYear()} Antview Technologies. All Rights Reserved. Prepared by Kuwar Aman Maurya, Quantum Labs.
          </div>
          <div className="flex space-x-4">
            <span className="hover:text-zinc-400 cursor-pointer">Security Codebase Audited</span>
            <span>&middot;</span>
            <span className="hover:text-zinc-400 cursor-pointer">Privacy Charter</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
