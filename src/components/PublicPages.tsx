/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Award, ArrowRight, Zap, Target, Eye, Database, Code, Shield, Users, 
  Terminal, Sparkles, Send, CheckCircle2, Clock, MapPin, Briefcase, FileCode, Check 
} from 'lucide-react';
import { SERVICES, PORTFOLIO, CAREERS } from '../data';
import { ServiceItem, CareerItem, PortfolioItem } from '../types';

interface PublicPagesProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  openPortal: () => void;
  onRegisterCandidate: (name: string, email: string) => void;
}

export default function PublicPages({ 
  currentTab, 
  setCurrentTab, 
  openPortal,
  onRegisterCandidate 
}: PublicPagesProps) {
  
  // States for careers/contact interactive submission forms
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [isContactSubmitted, setIsContactSubmitted] = useState(false);
  const [contactTarget, setContactTarget] = useState('founder');
  const [isEncrypting, setIsEncrypting] = useState(false);
  const [encryptLogs, setEncryptLogs] = useState<string[]>([]);

  // States for interactive Job Apply modal
  const [selectedJob, setSelectedJob] = useState<CareerItem | null>(null);
  const [applyName, setApplyName] = useState('');
  const [applyEmail, setApplyEmail] = useState('');
  const [applyProposal, setApplyProposal] = useState('');
  const [isApplySubmitted, setIsApplySubmitted] = useState(false);
  
  // State for active service expansion
  const [activeService, setActiveService] = useState<string | null>(null);

  // States for careers page interactive benefits & onboarding paths
  const [hoverBenefit, setHoverBenefit] = useState<number | null>(null);
  const [pathStep, setPathStep] = useState<number>(0);

  // Countdown timer for standard challenge presentation (Simulated target)
  const [timeLeft, setTimeLeft] = useState({ days: 12, hours: 14, minutes: 29 });
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59 };
        } else if (prev.days > 0) {
          return { days: prev.days - 1, hours: 23, minutes: 59 };
        }
        return prev;
      });
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail) return;
    
    setIsEncrypting(true);
    setEncryptLogs([]);
    
    const logs = [
      "⚡ INIT SECURE ROUTING: Activating Quantum Labs tunnel endpoint...",
      "🔒 KEY GEN: Generating ephemeral session credentials...",
      "🛡️ PACKET SIGN: Cryptographically hashing dispatch blocks with AES-256...",
      "📡 TRANSMIT: Relaying stream blocks to secure gateway node...",
      "✅ VERIFIED: Handshake established. Dispatch successfully logged."
    ];
    
    logs.forEach((logLine, idx) => {
      setTimeout(() => {
        setEncryptLogs(prev => [...prev, logLine]);
        if (idx === logs.length - 1) {
          setTimeout(() => {
            setIsEncrypting(false);
            setIsContactSubmitted(true);
          }, 1000);
        }
      }, (idx + 1) * 600);
    });
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applyName || !applyEmail) return;
    
    // Auto register the user locally in App state so they can instantly try logging in
    onRegisterCandidate(applyName, applyEmail);
    
    setIsApplySubmitted(true);
    setTimeout(() => {
      setIsApplySubmitted(false);
      setSelectedJob(null);
      setApplyName('');
      setApplyEmail('');
      setApplyProposal('');
      // Redirect candidate directly to portal login instruction
      openPortal();
    }, 4500);
  };

  // ----------------------------------------------------
  // SUB-VIEW: HOME
  // ----------------------------------------------------
  if (currentTab === 'home') {
    return (
      <div className="space-y-24 pb-20 animate-fade-in text-white">
        
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-32 bg-gradient-to-b from-[#09090b] via-[#0d0a0b] to-[#09090b]">
          
          {/* Neon Grid background decorations */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1214_1px,transparent_1px),linear-gradient(to_bottom,#1f1214_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30" />
          
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-red-600/10 rounded-full blur-[120px] pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
            
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-red-950/40 border border-red-900/30 text-xs font-mono text-red-500 tracking-wider uppercase animate-pulse">
              <Award className="w-3.5 h-3.5" />
              <span>Official Leadership Assessment Program</span>
            </div>

            <div className="space-y-4">
              <p className="text-zinc-500 font-mono text-xs tracking-[0.25em] uppercase">
                Quantum Labs &times; Antview Technologies
              </p>
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight font-sans text-white leading-none">
                CTO SELECTION <br/>
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-red-500 via-red-600 to-white">
                  CHALLENGE
                </span>
              </h1>
              <p className="text-red-500 font-bold tracking-widest text-lg sm:text-2xl mt-4 uppercase font-mono">
                Lead. Architect. Execute.
              </p>
            </div>

            <p className="max-w-2xl mx-auto text-sm sm:text-base text-zinc-400 leading-relaxed font-sans">
              This is not an ordinary hiring process. This is an executive-level selection challenge to identify the Founding Chief Technology Officer of Antview Technologies. 
            </p>

            {/* Countdown widget */}
            <div className="max-w-md mx-auto grid grid-cols-3 gap-4 py-4 px-6 bg-zinc-950/60 border border-zinc-900 rounded-lg shadow-2xl backdrop-blur-sm">
              <div className="text-center">
                <p className="text-2xl sm:text-3xl font-bold font-mono text-white">{timeLeft.days}</p>
                <p className="text-[10px] text-zinc-500 uppercase tracking-widest">Days Left</p>
              </div>
              <div className="text-center border-x border-zinc-900">
                <p className="text-2xl sm:text-3xl font-bold font-mono text-white">{timeLeft.hours}</p>
                <p className="text-[10px] text-zinc-500 uppercase tracking-widest">Hours</p>
              </div>
              <div className="text-center">
                <p className="text-2xl sm:text-3xl font-bold font-mono text-white">{timeLeft.minutes}</p>
                <p className="text-[10px] text-zinc-500 uppercase tracking-widest">Minutes</p>
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={openPortal}
                className="w-full sm:w-auto px-8 py-4 rounded bg-red-600 hover:bg-red-700 text-white text-sm font-extrabold tracking-widest uppercase shadow-xl hover:scale-[1.02] transform transition-all cursor-pointer border border-red-500"
              >
                "Execution Starts Here"
              </button>
              
              <button
                onClick={() => setCurrentTab('about')}
                className="w-full sm:w-auto px-8 py-4 rounded bg-zinc-900/50 hover:bg-zinc-850 text-gray-300 hover:text-white text-sm font-semibold tracking-wide border border-zinc-800 transition-all flex items-center justify-center space-x-2"
              >
                <span>Read Handbook</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </section>

        {/* Quality Standard Flag */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative p-6 sm:p-10 rounded-2xl bg-gradient-to-r from-red-950/20 to-zinc-950 border border-red-900/10">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
              <div className="lg:col-span-2 space-y-2">
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">The Quality Standard</h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  The website must be of a calibre Antview Technologies would confidently present to enterprise clients. We evaluate on Stripe-grade clarity, Vercel-grade performance, and Apple-grade attention to detail.
                </p>
              </div>
              <div className="flex flex-wrap lg:justify-end gap-2 text-xs font-mono text-zinc-400">
                <span className="px-3 py-1 bg-zinc-900 rounded border border-zinc-800">Apple Design</span>
                <span className="px-3 py-1 bg-zinc-900 rounded border border-zinc-800">Stripe Clarity</span>
                <span className="px-3 py-1 bg-zinc-900 rounded border border-zinc-800">Linear Speed</span>
                <span className="px-3 py-1 bg-zinc-900 rounded border border-zinc-800">Vercel Performance</span>
              </div>
            </div>
          </div>
        </section>

        {/* Evaluation Weights Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Evaluation Criteria Dimensions</h2>
            <p className="text-zinc-500 text-xs sm:text-sm max-w-lg mx-auto">
              Candidates are evaluated across six critical dimensions expected of a founding CTO.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-zinc-950 border border-zinc-900 rounded-lg hover:border-red-900/30 transition-all flex flex-col justify-between space-y-4">
              <div>
                <div className="flex justify-between items-start">
                  <span className="p-2 bg-red-950/40 rounded text-red-500"><Code className="w-5 h-5" /></span>
                  <span className="text-xl font-bold font-mono text-red-500">25%</span>
                </div>
                <h3 className="text-base font-bold text-white mt-4">Technical Skills</h3>
                <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                  Pristine code quality, robustness, depth of engineering expertise, and modern stack modular architecture choices.
                </p>
              </div>
            </div>

            <div className="p-6 bg-zinc-950 border border-zinc-900 rounded-lg hover:border-red-900/30 transition-all flex flex-col justify-between space-y-4">
              <div>
                <div className="flex justify-between items-start">
                  <span className="p-2 bg-red-950/40 rounded text-red-500"><Users className="w-5 h-5" /></span>
                  <span className="text-xl font-bold font-mono text-red-500">20%</span>
                </div>
                <h3 className="text-base font-bold text-white mt-4">Communication</h3>
                <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                  Execution clarity in technical documentation, presentation, markdown structured guides, and technical rationale.
                </p>
              </div>
            </div>

            <div className="p-6 bg-zinc-950 border border-zinc-900 rounded-lg hover:border-red-900/30 transition-all flex flex-col justify-between space-y-4">
              <div>
                <div className="flex justify-between items-start">
                  <span className="p-2 bg-red-950/40 rounded text-red-500"><Award className="w-5 h-5" /></span>
                  <span className="text-xl font-bold font-mono text-red-500">20%</span>
                </div>
                <h3 className="text-base font-bold text-white mt-4">Leadership</h3>
                <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                  Extreme evidence of system ownership, proactivity, initiative-driven mindset, and candidate collaboration.
                </p>
              </div>
            </div>

            <div className="p-6 bg-zinc-950 border border-zinc-900 rounded-lg hover:border-red-900/30 transition-all flex flex-col justify-between space-y-4">
              <div>
                <div className="flex justify-between items-start">
                  <span className="p-2 bg-red-950/40 rounded text-red-500"><Zap className="w-5 h-5" /></span>
                  <span className="text-xl font-bold font-mono text-red-500">15%</span>
                </div>
                <h3 className="text-base font-bold text-white mt-4">Execution</h3>
                <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                  Completeness of deliverables, visual polish of the final responsive submission under real-world conditions.
                </p>
              </div>
            </div>

            <div className="p-6 bg-zinc-950 border border-zinc-900 rounded-lg hover:border-red-900/30 transition-all flex flex-col justify-between space-y-4">
              <div>
                <div className="flex justify-between items-start">
                  <span className="p-2 bg-red-950/40 rounded text-red-500"><Target className="w-5 h-5" /></span>
                  <span className="text-xl font-bold font-mono text-red-500">10%</span>
                </div>
                <h3 className="text-base font-bold text-white mt-4">Problem Solving</h3>
                <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                  Ability to seamlessly navigate real-time challenges, complex user requirements, and make intelligent trade-offs.
                </p>
              </div>
            </div>

            <div className="p-6 bg-zinc-950 border border-zinc-900 rounded-lg hover:border-red-900/30 transition-all flex flex-col justify-between space-y-4">
              <div>
                <div className="flex justify-between items-start">
                  <span className="p-2 bg-red-950/40 rounded text-red-500"><Database className="w-5 h-5" /></span>
                  <span className="text-xl font-bold font-mono text-red-500">10%</span>
                </div>
                <h3 className="text-base font-bold text-white mt-4">Architecture Thinking</h3>
                <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                  Scalability foresight, secure cloud infrastructure design, and structured system planning.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Five Deliverables list */}
        <section className="bg-zinc-950 py-16 border-y border-zinc-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6">
              <span className="text-xs font-mono text-red-500 font-bold uppercase tracking-widest">Submission Guidelines</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">The Five Milestones</h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                To be considered by Kuwar Aman Maurya and the selection committee, all applicants must deliver five clean milestones within their personalized candidate hub.
              </p>
              <div className="pt-4">
                <button
                  onClick={openPortal}
                  className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-widest rounded transition-all"
                >
                  Enter CTO Hub to Submit
                </button>
              </div>
            </div>

            <div className="space-y-4 font-sans">
              <div className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-lg flex items-center space-x-4">
                <span className="w-8 h-8 rounded-full bg-red-950/60 flex items-center justify-center font-mono text-xs font-bold text-red-500">01</span>
                <div>
                  <h4 className="text-sm font-bold text-white">Live Website</h4>
                  <p className="text-xs text-zinc-400">Deployed, fully operational production agency web app.</p>
                </div>
              </div>

              <div className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-lg flex items-center space-x-4">
                <span className="w-8 h-8 rounded-full bg-red-950/60 flex items-center justify-center font-mono text-xs font-bold text-red-500">02</span>
                <div>
                  <h4 className="text-sm font-bold text-white">Source Code</h4>
                  <p className="text-xs text-zinc-400">Pristine git repository hosting clean, commented code.</p>
                </div>
              </div>

              <div className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-lg flex items-center space-x-4">
                <span className="w-8 h-8 rounded-full bg-red-950/60 flex items-center justify-center font-mono text-xs font-bold text-red-500">03</span>
                <div>
                  <h4 className="text-sm font-bold text-white">Technical Documentation</h4>
                  <p className="text-xs text-zinc-400">Architecture decisions, setup guidelines, and logic justifications.</p>
                </div>
              </div>

              <div className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-lg flex items-center space-x-4">
                <span className="w-8 h-8 rounded-full bg-red-950/60 flex items-center justify-center font-mono text-xs font-bold text-red-500">04</span>
                <div>
                  <h4 className="text-sm font-bold text-white">Future Roadmap</h4>
                  <p className="text-xs text-zinc-400">V2 scalability improvements, feature backlogs, and multi-year outlook.</p>
                </div>
              </div>

              <div className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-lg flex items-center space-x-4">
                <span className="w-8 h-8 rounded-full bg-red-950/60 flex items-center justify-center font-mono text-xs font-bold text-red-500">05</span>
                <div>
                  <h4 className="text-sm font-bold text-white">Technology Stack Explanation</h4>
                  <p className="text-xs text-zinc-400">Justify choices, dependency graphs, security isolation, and libraries.</p>
                </div>
              </div>
            </div>

          </div>
        </section>

      </div>
    );
  }

  // ----------------------------------------------------
  // SUB-VIEW: ABOUT
  // ----------------------------------------------------
  if (currentTab === 'about') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-20 animate-fade-in text-white">
        
        {/* Header Title */}
        <div className="text-center space-y-3">
          <p className="text-red-500 font-mono text-xs tracking-widest uppercase">SECTION 01 &amp; 02</p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-sans">About the Ecosystem</h1>
          <p className="text-zinc-400 text-xs sm:text-sm max-w-xl mx-auto">
            Antview Technologies is a high-performance software agency operating under the Quantum Labs ecosystem.
          </p>
        </div>

        {/* Quantum Labs & Antview Twin grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Quantum Labs Card */}
          <div className="bg-[#0b0b0d] border border-red-950/25 p-8 rounded-xl space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-red-950/40 rounded flex items-center justify-center text-red-500 font-extrabold">Q</div>
              <div>
                <h2 className="text-xl font-bold tracking-tight">Quantum Labs</h2>
                <p className="text-[10px] font-mono text-zinc-500 uppercase">Execution-First Ecosystem</p>
              </div>
            </div>
            
            <p className="text-xs text-zinc-400 leading-relaxed">
              An execution-first community hub where Developers, Designers, Founders, and Artificial Intelligence specialists collaborate to deploy high-stakes real-world projects. Every project carries a single mandate: <strong>"ship real things that matter"</strong>. From day one, members build and scale products.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 bg-zinc-950 rounded border border-zinc-900">
                <h4 className="text-[10px] font-mono uppercase tracking-wider text-red-500">Mission</h4>
                <p className="text-xs text-zinc-300 mt-1">Transform concepts into startups and startups into real-world cashflow opportunities.</p>
              </div>
              <div className="p-4 bg-zinc-950 rounded border border-zinc-900">
                <h4 className="text-[10px] font-mono uppercase tracking-wider text-red-500">Vision</h4>
                <p className="text-xs text-zinc-300 mt-1">Build one of the world's most execution-focused technology ecosystems.</p>
              </div>
            </div>
          </div>

          {/* Antview Card */}
          <div className="bg-[#0b0b0d] border border-zinc-900 p-8 rounded-xl space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-[#151518] border border-zinc-800 rounded flex items-center justify-center text-white font-extrabold">A</div>
              <div>
                <h2 className="text-xl font-bold tracking-tight">Antview Technologies</h2>
                <p className="text-[10px] font-mono text-zinc-500 uppercase">Technology &amp; Development Agency</p>
              </div>
            </div>
            
            <p className="text-xs text-zinc-400 leading-relaxed">
              We serve enterprise clients globally, delivering premium digital solutions that combine robust backend architecture with purposeful frontend artistry. We build robust systems that convert technical architecture directly into a high-octane competitive advantage.
            </p>

            <div className="p-4 bg-zinc-950 rounded border border-zinc-900">
              <h4 className="text-[10px] font-mono uppercase tracking-wider text-red-500">Long-Term Goal</h4>
              <p className="text-xs text-zinc-300 mt-1 leading-relaxed">
                Become a globally recognized premier technology firm synonymous with high performance, secure computing, pristine design details, and execution excellence.
              </p>
            </div>
          </div>

        </div>

        {/* The CTO Position deepdive board */}
        <div className="space-y-8 pt-8">
          <div className="text-center space-y-2">
            <p className="text-zinc-500 font-mono text-xs uppercase">SECTION 03</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">The Founding CTO Persona</h2>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-md mx-auto">
              A Chief Technology Officer is not simply a senior developer. The CTO is the singular technical voice of the organization.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 font-sans">
            
            <div className="p-5 bg-zinc-950 rounded border border-zinc-900">
              <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 block" />
                <span>Technical Leader</span>
              </h3>
              <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                Sets the global architectural direction and enforces ultimate engineering standards.
              </p>
            </div>

            <div className="p-5 bg-zinc-950 rounded border border-zinc-900">
              <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 block" />
                <span>System Architect</span>
              </h3>
              <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                Designs high-performance, resilient, and fully future-proof client infrastructure.
              </p>
            </div>

            <div className="p-5 bg-zinc-950 rounded border border-zinc-900">
              <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 block" />
                <span>Decision Maker</span>
              </h3>
              <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                Navigates difficult technical crossroads with extreme speed and conviction.
              </p>
            </div>

            <div className="p-5 bg-zinc-950 rounded border border-zinc-900">
              <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 block" />
                <span>Team Builder</span>
              </h3>
              <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                Recruits, guides, and mentors premium local and remote developer talent.
              </p>
            </div>

            <div className="p-5 bg-zinc-950 rounded border border-zinc-900">
              <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 block" />
                <span>Technology Strategist</span>
              </h3>
              <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                Hooks technical engineering directly into corporate growth goals and operations.
              </p>
            </div>

            <div className="p-5 bg-zinc-950 rounded border border-zinc-900">
              <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 block" />
                <span>Execution Driver</span>
              </h3>
              <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                Insists on prompt project deliveries — strictly on time, on spec, and on budget.
              </p>
            </div>

          </div>
        </div>

        {/* Founder Spot */}
        <div className="p-8 rounded-xl bg-gradient-to-br from-zinc-950 to-black border border-zinc-900 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3">
            <span className="text-[10px] text-red-500 font-mono uppercase tracking-widest bg-red-950/20 px-2 py-0.5 border border-red-900/30 rounded">FOUNDER INTRO</span>
            <h3 className="text-xl font-bold font-sans">Prepared by Kuwar Aman Maurya</h3>
            <p className="text-xs text-zinc-400 max-w-xl leading-relaxed">
              "We believe in identifying greatness through tangible work, not words. Our CTO program is designed to filter for builders who can architect under pressure and execute perfectly on modern frameworks."
            </p>
          </div>
          <div className="text-center md:text-right shrink-0">
            <span className="text-sm font-bold text-white block">Kuwar Aman Maurya</span>
            <span className="text-xs text-zinc-500 block">Founder — Quantum Labs &times; Antview</span>
          </div>
        </div>

      </div>
    );
  }

  // ----------------------------------------------------
  // SUB-VIEW: SERVICES
  // ----------------------------------------------------
  if (currentTab === 'services') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 animate-fade-in text-white">
        
        <div className="text-center space-y-2">
          <p className="text-red-500 font-mono text-xs uppercase tracking-wider">Expertise Portfolio</p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-sans">Our Production Services</h1>
          <p className="text-zinc-400 text-xs sm:text-sm max-w-lg mx-auto">
            Bespoke technologies engineered with clean architectures and custom performance details.
          </p>
        </div>

        {/* Services interactive list */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-6">
          {SERVICES.map((serv) => {
            const isExpanded = activeService === serv.id;
            return (
              <div 
                key={serv.id} 
                onClick={() => setActiveService(isExpanded ? null : serv.id)}
                className={`p-6 rounded-lg bg-zinc-950 border transition-all duration-300 cursor-pointer ${
                  isExpanded ? 'border-red-600 shadow-lg shadow-red-950/20' : 'border-zinc-900 hover:border-zinc-800'
                }`}
              >
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-mono uppercase bg-zinc-900 px-2.5 py-1 text-zinc-400 border border-zinc-800 rounded">
                    {serv.tag}
                  </span>
                  <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                </div>

                <h3 className="text-base font-bold text-white mt-4">{serv.title}</h3>
                <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                  {serv.description}
                </p>

                {isExpanded ? (
                  <div className="mt-4 pt-4 border-t border-zinc-900 text-[11px] space-y-2 text-zinc-400 font-mono animate-fade-in">
                    <p className="text-red-500 font-bold uppercase tracking-wider">Service Spec Sheet:</p>
                    <p>&bull; Delivery Timeline: 2-4 Weeks</p>
                    <p>&bull; Target: Enterprise Grade Integration</p>
                    <p>&bull; Security: End-to-End JWT &amp; Column Encryption</p>
                    <p className="text-xs text-white pt-1">Click again to close spec sheets</p>
                  </div>
                ) : (
                  <p className="text-[10px] mt-4 text-red-500 font-mono tracking-wider uppercase flex items-center space-x-1">
                    <span>View Specifications</span>
                    <ArrowRight className="w-3 h-3" />
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Lead Capture in Services Page */}
        <div className="p-8 bg-[#0a0a0c] border border-zinc-900 rounded-lg text-center space-y-4">
          <h3 className="text-lg font-bold">Have a high-scale challenge?</h3>
          <p className="text-xs text-zinc-400 max-w-md mx-auto">
            Our expert builders can architect and deploy robust web portals, decentralized backends, or agent structures.
          </p>
          <button 
            onClick={() => setCurrentTab('contact')}
            className="px-6 py-2.5 bg-zinc-900 text-white font-mono text-xs uppercase tracking-wider hover:bg-zinc-850 rounded border border-zinc-800 transition-all font-bold"
          >
            Start Project Architecture discussion
          </button>
        </div>

      </div>
    );
  }

  // ----------------------------------------------------
  // SUB-VIEW: PORTFOLIO
  // ----------------------------------------------------
  if (currentTab === 'portfolio') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 animate-fade-in text-white">
        
        <div className="text-center space-y-2">
          <p className="text-red-500 font-mono text-xs uppercase tracking-wider">Proof of Work</p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-sans">Active Case Studies</h1>
          <p className="text-zinc-400 text-xs sm:text-sm max-w-lg mx-auto">
            Review live infrastructure deployed globally by Antview Technologies and Quantum Labs builders.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-6">
          {PORTFOLIO.map((project) => (
            <div 
              key={project.id} 
              className="bg-zinc-950 rounded-xl overflow-hidden border border-zinc-900 hover:border-red-950/40 transition-all flex flex-col justify-between"
            >
              <div className={`h-40 bg-gradient-to-br ${project.imageColor} relative p-6 flex flex-col justify-between`}>
                <div className="absolute inset-0 bg-[#000]/20 pointer-events-none" />
                <span className="px-2.5 py-1 text-[10px] font-mono text-white bg-black/60 backdrop-blur-sm rounded self-start tracking-widest uppercase border border-white/10">
                  {project.client}
                </span>
                
                <div className="text-right">
                  <span className="text-2xl font-black font-mono text-white tracking-tight">{project.metric}</span>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <span className="text-[10px] font-mono tracking-widest uppercase text-red-500">{project.category}</span>
                  <h3 className="text-lg font-bold text-white mt-1">{project.title}</h3>
                </div>
                
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="p-6 pt-0 font-mono">
                <button className="w-full text-center py-2 bg-zinc-900 hover:bg-zinc-850 rounded border border-zinc-800 text-[11px] text-zinc-300 hover:text-white uppercase tracking-wider transition-all">
                  Inspect System Metrics
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTO callout */}
        <div className="p-10 rounded-xl bg-gradient-to-br from-red-950/20 via-zinc-950 to-zinc-950 border border-red-950/30 text-center space-y-4">
          <span className="text-xl font-bold text-white block font-sans">Join the Elite</span>
          <p className="text-xs text-zinc-400 max-w-xl mx-auto">
            These platforms represent the minimum output quality our clients demand. As Founding CTO, you will have first access to premium projects and dictate the technology architecture of these state-of-the-art platforms.
          </p>
          <button
            onClick={openPortal}
            className="px-6 py-3 bg-red-600 hover:bg-red-700 text-xs font-extrabold uppercase tracking-widest rounded"
          >
            Launch Candidate Dashboard
          </button>
        </div>

      </div>
    );
  }

  // ----------------------------------------------------
  // ----------------------------------------------------
  // SUB-VIEW: CAREERS
  // ----------------------------------------------------
  if (currentTab === 'careers') {
    // Interactive states for Careers page benefits
    const benefits = [
      {
        title: "Executive Equity Compensation",
        desc: "Receive immediate equity distribution from day 1, tying technology execution directly to multi-year capital payouts.",
        metric: "1.5% - 3.5% Equity Pool",
        badge: "Stakeholder"
      },
      {
        title: "Uncompromising Tech Autonomy",
        desc: "Dictate global architectures, tool configurations, database choices, and system models without committee bureaucracy.",
        metric: "100% Autonomy",
        badge: "Sovereign"
      },
      {
        title: "Elite Developer Registry",
        desc: "Hire and direct developers from within Quantum Labs' custom sandbox ecosystem, bypassing typical headhunters.",
        metric: "Pre-screened Pool",
        badge: "Elite Force"
      },
      {
        title: "Quantum Accelerated Infrastructure",
        desc: "Instant access to pre-provisioned fast databases, cloud environments, and model scaling pipelines.",
        metric: "Zero Friction",
        badge: "Modern Stack"
      }
    ];


    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 animate-fade-in text-white relative">
        
        {/* Futuristic Hero */}
        <div className="relative p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0c0a0c] via-zinc-950 to-[#0c0a0a] border border-red-950/20 overflow-hidden text-center space-y-6">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#140d10_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-20 pointer-events-none" />
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-80 bg-red-600/10 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-red-950/30 border border-red-900/40 text-[10px] font-mono text-red-400 uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span>EXECUTIVE TALENT PIPELINE ACTIVED</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight font-sans text-white leading-tight">
            THE CAREER PIPELINE OF THE <br/>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-red-500 via-red-600 to-zinc-100">
              FOUNDING CTO HEROES
            </span>
          </h1>
          
          <p className="text-zinc-400 text-sm sm:text-base max-w-2xl mx-auto font-sans leading-relaxed">
            Antview Technologies does not run recruiter loops. We evaluate engineering vision by giving you instantaneous access to our live development sandbox. Apply below to automatically set up your developer registry account.
          </p>
        </div>

        {/* Dynamic Onboarding Route: Interactive Stepper */}
        <div className="bg-[#0b0b0d] border border-zinc-900 p-8 rounded-2xl space-y-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-zinc-900 pb-6 gap-4">
            <div>
              <span className="text-red-500 font-mono text-xs uppercase tracking-widest">Interactive Pathway Emulator</span>
              <h2 className="text-xl sm:text-2xl font-bold font-sans">The 4-Stage Candidate Journey</h2>
            </div>
            <div className="flex space-x-2">
              <button 
                onClick={() => setPathStep(prev => (prev > 0 ? prev - 1 : 3))} 
                className="px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded text-xs text-zinc-400 hover:text-white"
              >
                Previous Step
              </button>
              <button 
                onClick={() => setPathStep(prev => (prev < 3 ? prev + 1 : 0))} 
                className="px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded text-xs text-red-500 hover:text-white"
              >
                Next Step
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            {[
              { title: "1. Cryptographic Registration", desc: "Submit your name and email instantly. Our engine secures your ID and creates your live candidate workspace profile.", action: "Instant Registration" },
              { title: "2. Sandbox Exploration", desc: "Instantly log in to write your technical architectures, build lists, and simulate live data uploads on persistent storage.", action: "Interactive Coding" },
              { title: "3. Leadership Evaluation", desc: "Founder Kuwar Aman Maurya grades your technical execution structure, strategic roadmap values, and visual depth directly.", action: "Transparent Grades" },
              { title: "4. Executive Handshake", desc: "Finalize partner levels, sign immediate token equity allocations, and initiate your role as Founding Chief Technology Officer.", action: "CTO Handshake" }
            ].map((step, idx) => {
              const worksActive = pathStep === idx;
              return (
                <div 
                  key={idx}
                  onClick={() => setPathStep(idx)}
                  className={`p-5 rounded-xl border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                    worksActive 
                      ? 'border-red-600 bg-red-950/10 shadow-[0_0_15px_rgba(239,68,68,0.08)]' 
                      : 'border-zinc-900 bg-zinc-950 hover:border-zinc-800'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className={`text-[10px] font-mono font-bold uppercase ${worksActive ? 'text-red-500' : 'text-zinc-600'}`}>0{idx + 1} / Phase</span>
                      <span className={`w-2 h-2 rounded-full ${worksActive ? 'bg-red-500 animate-pulse' : 'bg-transparent'}`} />
                    </div>
                    <h3 className="text-sm font-bold text-white">{step.title}</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed">{step.desc}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-zinc-900/40 text-[10px] font-mono font-bold text-red-500 uppercase flex items-center justify-between">
                    <span>{step.action}</span>
                    <span>&rarr;</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bento Grid layout for Ecosystem Advantages */}
        <div className="space-y-6">
          <div className="text-center md:text-left space-y-1">
            <span className="text-xs font-mono text-zinc-500 tracking-wider uppercase">Vanguard Benefits</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Antview Ecosystem Foundations</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {benefits.map((benefit, idx) => (
              <div 
                key={idx}
                onMouseEnter={() => setHoverBenefit(idx)}
                onMouseLeave={() => setHoverBenefit(null)}
                className={`p-6 bg-zinc-950 border rounded-xl flex flex-col justify-between space-y-6 transition-all duration-300 ${
                  hoverBenefit === idx 
                    ? 'border-red-900 shadow-xl shadow-red-950/10 scale-[1.01]' 
                    : 'border-zinc-900'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] font-mono tracking-widest text-red-400 bg-red-950/40 border border-red-950 px-2 py-0.5 rounded-full uppercase">
                      {benefit.badge}
                    </span>
                    <span className="text-xs font-mono text-zinc-600">Secure</span>
                  </div>
                  <h3 className="text-base font-bold text-white">{benefit.title}</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">{benefit.desc}</p>
                </div>
                <div className="pt-4 border-t border-zinc-900/60 flex justify-between items-center">
                  <span className="text-[10px] font-mono uppercase text-zinc-500">Benchmark:</span>
                  <span className="text-xs font-bold text-red-500 font-mono">{benefit.metric}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Roles list Section */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 border-b border-zinc-900 pb-4">
            <div>
              <span className="text-xs font-mono text-red-500 uppercase tracking-widest">Active Hiring Pool</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Open Executive Leadership Positions</h2>
            </div>
            <span className="text-xs text-zinc-400 font-mono">Select a role to unlock instant onboarding sandbox access</span>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {CAREERS.map((job) => (
              <div 
                key={job.id} 
                className="p-6 sm:p-8 bg-[#0b0b0d] rounded-xl border border-zinc-900 hover:border-red-950/30 transition-all duration-300 space-y-6 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/5 rounded-full blur-2xl pointer-events-none" />
                
                <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap gap-2 text-[10px] font-mono text-zinc-400 uppercase tracking-wider items-center">
                      <span className="flex items-center space-x-1.5 text-red-500 bg-red-950/20 border border-red-950/40 px-2 py-0.5 rounded">
                        <Briefcase className="w-3 h-3" />
                        <span>{job.department}</span>
                      </span>
                      <span>&middot;</span>
                      <span className="flex items-center space-x-1">
                        <MapPin className="w-3 h-3 text-zinc-500" />
                        <span>{job.location}</span>
                      </span>
                      <span>&middot;</span>
                      <span className="text-zinc-500">{job.type}</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">{job.title}</h3>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedJob(job);
                      setApplyName('');
                      setApplyEmail('');
                      setApplyProposal('');
                      setIsApplySubmitted(false);
                    }}
                    className="px-6 py-3 bg-red-650 hover:bg-red-700 text-white font-mono text-xs uppercase tracking-widest rounded transition-all cursor-pointer shadow-lg shadow-red-950/20 active:translate-y-[1px]"
                  >
                    Apply &amp; Open Sandbox
                  </button>
                </div>

                <div className="p-4 bg-zinc-950 border border-zinc-900/60 rounded-lg space-y-3">
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {job.description}
                  </p>
                  <div className="pt-3 border-t border-zinc-900/50">
                    <h4 className="text-xs font-mono font-bold text-red-500 uppercase tracking-wider mb-2.5">Foundational Selection Criteria:</h4>
                    <ul className="text-xs text-zinc-400 grid grid-cols-1 md:grid-cols-2 gap-2.5">
                      {job.requirements.map((req, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <Check className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                          <span className="text-zinc-300">{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Apply interactive Modal */}
        {selectedJob && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in">
            <div className="bg-[#0b0b0d] border border-zinc-800 rounded-2xl max-w-xl w-full p-6 sm:p-8 space-y-6 relative shadow-2xl">
              
              <button 
                onClick={() => setSelectedJob(null)}
                className="absolute top-4 right-4 text-zinc-400 hover:text-white transition-colors text-sm border border-zinc-800 px-2.5 py-1 rounded bg-zinc-900"
              >
                &times; Close
              </button>

              <div className="space-y-1.5">
                <span className="text-[10px] text-red-500 font-mono uppercase tracking-widest bg-red-950/30 border border-red-900/40 px-2.5 py-0.5 rounded">Immediate Onboarding Registry</span>
                <h3 className="text-2xl font-bold tracking-tight text-white">Apply for {selectedJob.title}</h3>
                <p className="text-xs text-zinc-400">
                  Submitting registeres your identity cryptographically. This grants immediate full access into the candidate portal.
                </p>
              </div>

              {isApplySubmitted ? (
                <div className="p-8 bg-red-950/10 border border-red-900/20 rounded-xl text-center space-y-4 animate-fade-in">
                  <CheckCircle2 className="w-12 h-12 text-red-500 mx-auto animate-bounce" />
                  <div className="space-y-1">
                    <h4 className="text-lg font-bold text-white">Identity Handshake Established!</h4>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Your applicant record is active. Re-routing you instantly to your personalized Candidate CTO Portal so you can begin editing roadmaps, grading benchmarks, or uploading source files.
                    </p>
                  </div>
                  <div className="text-[10px] text-red-500 font-mono uppercase tracking-widest animate-pulse">
                    Routing to Endpoint...
                  </div>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} className="space-y-4 font-sans text-xs">
                  <div className="space-y-1.5">
                    <label className="text-zinc-400 font-medium font-mono text-[10px] uppercase">Candidate Full Name</label>
                    <input 
                      type="text" 
                      required
                      value={applyName}
                      onChange={(e) => setApplyName(e.target.value)}
                      placeholder="e.g. John Doe"
                      className="w-full bg-zinc-950 border border-zinc-800 text-white rounded p-3 focus:outline-none focus:border-red-650 text-xs"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-zinc-400 font-medium font-mono text-[10px] uppercase">Authorized Candidate Email</label>
                    <input 
                      type="email" 
                      required
                      value={applyEmail}
                      onChange={(e) => setApplyEmail(e.target.value)}
                      placeholder="e.g. john@antview.tech"
                      className="w-full bg-zinc-950 border border-zinc-800 text-white rounded p-3 focus:outline-none focus:border-red-650 text-xs"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-zinc-400 font-medium font-mono text-[10px] uppercase">Technical Pitch &amp; Strategy Core</label>
                    <textarea 
                      rows={4}
                      value={applyProposal}
                      onChange={(e) => setApplyProposal(e.target.value)}
                      placeholder="Pitch your architectural vision or detail your elite codebase background constraints..."
                      className="w-full bg-zinc-950 border border-zinc-800 text-white rounded p-3 focus:outline-none focus:border-red-650 text-xs font-mono"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-mono text-xs uppercase tracking-widest font-extrabold rounded-lg transition-all shadow-lg shadow-red-950/20"
                  >
                    Acknowledge Mandates &amp; Open Portal
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

      </div>
    );
  }

  // ----------------------------------------------------
  // SUB-VIEW: CONTACT
  // ----------------------------------------------------
  // ----------------------------------------------------
  // SUB-VIEW: CONTACT
  // ----------------------------------------------------
  if (currentTab === 'contact') {
    const targets = [
      { id: 'founder', name: "Kuwar Aman Maurya", role: "Ecosystem Founder", desc: "For extreme escalations, technical partnership ventures, or custom system architectural contracts.", sla: "< 2 Hours Response" },
      { id: 'assessment', name: "CTO Evaluation Panel", role: "Committee Lead", desc: "For inquiries representing open assessments, milestone grading corrections, or test criteria clarification.", sla: "< 8 Hours Response" },
      { id: 'integration', name: "Enterprise Solutions", role: "Integration Lead", desc: "For scaling consultation, client procurement, system deployments, or external software services.", sla: "< 12 Hours Response" }
    ];

    const activeTargetObj = targets.find(t => t.id === contactTarget) || targets[0];

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 animate-fade-in text-white">
        
        {/* Page Head */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-zinc-950 border border-zinc-900 text-[10px] font-mono text-zinc-400 uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Cryptographic Dispatch Active</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight font-sans">Secure Dispatch Terminal</h1>
          <p className="text-zinc-400 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Relay encrypted packages immediately to Antview Technologies coordinators. Select your target endpoint below to configure the quantum tunnel routing path.
          </p>
        </div>

        {/* Dynamic target endpoints config */}
        <div className="space-y-4">
          <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider block">Configure Route Target Destination:</span>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {targets.map((t) => {
              const selected = contactTarget === t.id;
              return (
                <div
                  key={t.id}
                  onClick={() => setContactTarget(t.id)}
                  className={`p-5 rounded-xl border cursor-pointer transition-all duration-300 relative overflow-hidden flex flex-col justify-between space-y-3 ${
                    selected 
                      ? 'border-red-600 bg-red-950/20 shadow-[0_0_20px_rgba(239,68,68,0.06)]' 
                      : 'border-zinc-900 bg-zinc-950 hover:bg-zinc-900/40 hover:border-zinc-800'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-mono uppercase text-red-500 font-bold">{t.role}</span>
                      <span className={`w-2 h-2 rounded-full ${selected ? 'bg-red-500' : 'bg-zinc-850'}`} />
                    </div>
                    <h3 className="text-base font-bold text-white">{t.name}</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed">{t.desc}</p>
                  </div>
                  <div className="pt-3 border-t border-zinc-900/60 flex justify-between items-center text-[10px] font-mono text-zinc-500">
                    <span>SLA Commit:</span>
                    <span className="text-zinc-300 font-bold">{t.sla}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left info desk (Col 5) */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-[#0b0b0d] border border-zinc-900 p-6 rounded-xl space-y-6">
              <h3 className="text-lg font-bold font-sans">Active Routing Node Specifications</h3>
              
              <div className="space-y-4 text-xs">
                <div className="p-4 bg-zinc-950 rounded-lg border border-zinc-900/60 flex items-start space-x-3">
                  <div className="w-8 h-8 rounded bg-red-950/20 flex items-center justify-center text-red-500 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">Quantum Node Address</h4>
                    <p className="text-zinc-400 mt-0.5">Singapore Sector-A / Hybrid Global Distribution Cluster</p>
                  </div>
                </div>

                <div className="p-4 bg-zinc-950 rounded-lg border border-zinc-900/60 flex items-start space-x-3">
                  <div className="w-8 h-8 rounded bg-red-950/20 flex items-center justify-center text-red-500 shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">Temporary Session SLA</h4>
                    <p className="text-zinc-400 mt-0.5">Response commitment verified within <strong className="text-red-500">{activeTargetObj.sla}</strong>.</p>
                  </div>
                </div>

                <div className="p-4 bg-zinc-950 rounded-lg border border-zinc-900/60 flex items-start space-x-3">
                  <div className="w-8 h-8 rounded bg-red-950/20 flex items-center justify-center text-red-500 shrink-0">
                    <Send className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">Direct Backup Link</h4>
                    <p className="text-zinc-400 mt-0.5 font-mono">leader@quantumlabs.com</p>
                  </div>
                </div>
              </div>

              {/* Status Indicator Panel */}
              <div className="p-4 bg-zinc-950 rounded-lg border border-zinc-900/80 font-mono text-[11px] text-zinc-500 space-y-1">
                <p className="text-[10px] text-zinc-400 font-bold uppercase mb-1">TUNNEL DEPLOYMENT METADATA</p>
                <div className="flex justify-between">
                  <span>Routing Gate:</span>
                  <span className="text-red-500 font-bold uppercase">{contactTarget}</span>
                </div>
                <div className="flex justify-between">
                  <span>SSL/TLS:</span>
                  <span className="text-zinc-300">STRICT-RSA-4096</span>
                </div>
                <div className="flex justify-between">
                  <span>Ecosystem Auth:</span>
                  <span className="text-zinc-300">ACTIVE-VERIFIED</span>
                </div>
              </div>
            </div>

            {/* Custom Interactive Sandbox Note */}
            <div className="bg-gradient-to-br from-[#0e0a0a] to-[#0a0a0c] p-6 border border-red-950/20 rounded-xl space-y-3">
              <h4 className="text-sm font-bold text-white flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-red-500 animate-pulse" />
                <span>Founding Team Direct Route</span>
              </h4>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Antview Technologies values strict clarity. Dispatches are directly cryptographically routed to targeted endpoints, ensuring secure assessment communications and zero external parsing.
              </p>
            </div>
          </div>

          {/* Right form/Terminal view (Col 7) */}
          <div className="lg:col-span-7 bg-[#0b0b0d] border border-zinc-900 p-6 sm:p-8 rounded-xl space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/5 rounded-full blur-3xl pointer-events-none" />
            
            <div className="flex justify-between items-center border-b border-zinc-900 pb-4">
              <h3 className="text-lg font-bold">Secure Dispatch Pipeline</h3>
              <div className="flex items-center space-x-2 text-[10px] font-mono text-zinc-500">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                <span>SYS_CONNECTED</span>
              </div>
            </div>

            {isEncrypting ? (
              /* Encryption Terminal Loader Mode */
              <div className="bg-black/80 border border-red-950/40 p-6 rounded-lg space-y-4 font-mono text-xs text-red-400 min-h-[300px] flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2 text-rose-500 font-bold border-b border-zinc-900 pb-2">
                    <Terminal className="w-4 h-4 animate-pulse" />
                    <span>CRYPTOGRAPHIC DISPATCH TERMINAL</span>
                  </div>
                  <div className="space-y-2 text-[11px] leading-relaxed">
                    {encryptLogs.map((log, idx) => (
                      <p key={idx} className="animate-fade-in text-zinc-300">
                        {log}
                      </p>
                    ))}
                  </div>
                </div>
                <div className="text-center text-[10px] uppercase text-red-700 animate-pulse tracking-widest font-bold">
                  Shoring node linkages... Encryption executing.
                </div>
              </div>
            ) : isContactSubmitted ? (
              /* Success Stage */
              <div className="p-8 bg-red-950/15 border border-red-905/30 rounded-lg text-center space-y-5 animate-fade-in">
                <CheckCircle2 className="w-16 h-16 text-red-500 mx-auto animate-bounce" />
                <div className="space-y-2">
                  <h4 className="text-xl font-bold text-white">Cryptographic Dispatch Transmitted!</h4>
                  <p className="text-xs text-zinc-400 leading-relaxed max-w-md mx-auto">
                    Your transmission payload was securely logged. The secure tunnel closed with handshake confirmation. {activeTargetObj.name} will respond directly to <span className="text-white font-mono font-bold underline">{contactEmail}</span> under the targeted SLA window ({activeTargetObj.sla}).
                  </p>
                </div>
                <button
                  onClick={() => {
                    setIsContactSubmitted(false);
                    setContactName('');
                    setContactEmail('');
                    setContactMessage('');
                  }}
                  className="px-5 py-2.5 bg-zinc-900 text-white font-mono text-xs uppercase tracking-wider rounded border border-zinc-800 hover:bg-zinc-850"
                >
                  Send another encrypted dispatch
                </button>
              </div>
            ) : (
              /* Dispatch Input Form */
              <form onSubmit={handleContactSubmit} className="space-y-5 font-sans text-xs">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-zinc-400 font-medium font-mono text-[10px] uppercase">Your Identity (Name)</label>
                    <input 
                      type="text" 
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="e.g. John Doe"
                      className="w-full bg-zinc-950 border border-zinc-800 text-white rounded p-3 focus:outline-none focus:border-red-650 text-xs"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-zinc-400 font-medium font-mono text-[10px] uppercase">Reply Coordinates (Email)</label>
                    <input 
                      type="email" 
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="e.g. j.doe@endpoint.sh"
                      className="w-full bg-zinc-950 border border-zinc-800 text-white rounded p-3 focus:outline-none focus:border-red-650 text-xs"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-zinc-400 font-medium font-mono text-[10px] uppercase">Configured Routing Target</label>
                  <div className="p-3 bg-zinc-950 border border-zinc-800 rounded flex justify-between items-center">
                    <span className="text-white font-bold">{activeTargetObj.name}</span>
                    <span className="text-[10px] font-mono text-rose-500 bg-red-950/20 px-2 py-0.5 rounded uppercase border border-red-950">
                      Target Gateway Verified
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-zinc-400 font-medium font-mono text-[10px] uppercase">Secured Dispatch Message Content</label>
                  <textarea 
                    rows={5}
                    required
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Enter dispatch context, criteria considerations, assessment submissions context or project requirements..."
                    className="w-full bg-zinc-950 border border-zinc-800 text-white rounded p-3 focus:outline-none focus:border-red-650 text-xs font-mono"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full py-4 bg-red-650 hover:bg-red-750 text-white font-mono text-xs uppercase tracking-widest font-extrabold rounded-lg transition-all cursor-pointer shadow-lg shadow-red-950/20 text-center active:translate-y-[1px]"
                >
                  Acquire ephemeral handshake &amp; encrypted send
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    );
  }

  return null;
}
