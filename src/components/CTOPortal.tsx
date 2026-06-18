/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { 
  Lock, Mail, Eye, EyeOff, ShieldAlert, CheckCircle, ChevronRight, UploadCloud,
  FileText, Activity, Layers, Compass, BarChart2, TrendingUp, Sliders, Settings, Check, X, LogIn
} from 'lucide-react';
import { 
  ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, AreaChart, Area
} from 'recharts';
import { Candidate, SubmissionStatus } from '../types';

interface CTOPortalProps {
  isLoggedIn: boolean;
  currentUser: Candidate | null;
  candidatesList: Candidate[];
  onLogin: (email: string, pass: string) => boolean;
  onLogout: () => void;
  onStatusUpdate: (candidateId: string, item: string, status: SubmissionStatus) => void;
  onScoreUpdate: (candidateId: string, scores: any) => void;
  onContentUpdate: (candidateId: string, field: 'roadmapContent' | 'architectureNotes', content: string) => void;
}

export default function CTOPortal({
  isLoggedIn,
  currentUser,
  candidatesList,
  onLogin,
  onLogout,
  onStatusUpdate,
  onScoreUpdate,
  onContentUpdate
}: CTOPortalProps) {
  
  // Login states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);

  // Tabs within logged-in Portal
  const [activePortalTab, setActivePortalTab] = useState<'overview' | 'submissions' | 'simulator' | 'administration'>('overview');

  // File drag-and-drop states
  const [dragActive, setDragActive] = useState(false);
  const [uploadSuccessMessage, setUploadSuccessMessage] = useState('');
  const [selectedSubItem, setSelectedSubItem] = useState<string>('liveWebsite');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Interactive Grade simulation values (cloned from user's current scores client-side)
  const [simScores, setSimScores] = useState({
    technicalSkills: 88,
    communication: 92,
    leadership: 85,
    execution: 90,
    problemSolving: 84,
    architectureThinking: 95
  });

  // Admin filter states
  const [adminSelectedCandidateId, setAdminSelectedCandidateId] = useState<string>('user-cand');

  // Initialize simulation values if user logs in
  React.useEffect(() => {
    if (currentUser && currentUser.role === 'candidate') {
      setSimScores({ ...currentUser.scores });
    }
  }, [currentUser]);

  // Helper score calculator (Weights: Tech 25%, Comm 20%, Lead 20%, Exec 15%, Prob 10%, Arch 10%)
  const calculateWeightedScore = (scores: any) => {
    const raw = (scores.technicalSkills * 0.25) +
                (scores.communication * 0.20) +
                (scores.leadership * 0.20) +
                (scores.execution * 0.15) +
                (scores.problemSolving * 0.10) +
                (scores.architectureThinking * 0.10);
    return Math.round(raw * 10) / 10;
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    const success = onLogin(email, password);
    if (!success) {
      setLoginError('Invalid security credentials. Check registered email.');
    }
  };

  const autofillCredentials = (role: 'applicant' | 'coordinator') => {
    if (role === 'applicant') {
      setEmail('bhoomiibhardwajj@gmail.com');
      setPassword('password123');
    } else {
      setEmail('kuwar@quantumlabs.com');
      setPassword('adminPass123');
    }
  };

  const getPasswordStrength = (pass: string) => {
    if (!pass) return { label: 'Empty', color: 'bg-zinc-800', width: 'w-0' };
    if (pass.length < 6) return { label: 'Weak', color: 'bg-red-600', width: 'w-1/3' };
    if (pass.length < 10) return { label: 'Good', color: 'bg-orange-500', width: 'w-2/3' };
    return { label: 'Secure', color: 'bg-emerald-500', width: 'w-full' };
  };

  // Drag and Drop handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      triggerMockUpload(droppedFile.name);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      triggerMockUpload(e.target.files[0].name);
    }
  };

  const triggerMockUpload = (fileName: string) => {
    if (!currentUser) return;
    setUploadSuccessMessage(`Successfully uploaded file "${fileName}" to CTO Portal sandbox.`);
    onStatusUpdate(currentUser.id, selectedSubItem, 'SUBMITTED');
    setTimeout(() => {
      setUploadSuccessMessage('');
    }, 4500);
  };

  // ----------------------------------------------------
  // SUB-VIEW: NOT LOGGED IN (LOGIN PORTAL SCREEN)
  // ----------------------------------------------------
  if (!isLoggedIn || !currentUser) {
    const pStrength = getPasswordStrength(password);
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-in text-white space-y-8">
        
        <div className="text-center space-y-2">
          <span className="text-[10px] text-red-500 font-mono uppercase tracking-widest bg-red-950/20 px-2.5 py-1 border border-red-900/30 rounded">
            TLS ENCRYPTED PORTAL
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-sans">CTO Portal Access</h1>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-sm mx-auto">
            Review performance analytics, write roadmap documents, and track selection checklist submissions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch pt-2">
          
          {/* Quick instructions & Quick test fills */}
          <div className="p-6 rounded-lg bg-[#0c0c0e] border border-zinc-900 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <h2 className="text-lg font-bold font-sans">Selection Portal Utilities</h2>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Registered candidates can access real-time ratings given by coordinators, update their tech roadmaps, and submit system code files.
              </p>
              
              <ul className="text-xs text-zinc-400 space-y-2 font-sans">
                <li className="flex items-center space-x-2">
                  <Check className="w-3.5 h-3.5 text-zinc-600 shrink-0" />
                  <span>Real-time calculated weighted grades.</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="w-3.5 h-3.5 text-zinc-600 shrink-0" />
                  <span>Interactively test scores via our Simulator.</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Check className="w-3.5 h-3.5 text-zinc-600 shrink-0" />
                  <span>Write, outline, or save your V2 architectural roadmap.</span>
                </li>
              </ul>
            </div>

            <div className="p-4 bg-zinc-950 rounded border border-zinc-900 space-y-2">
              <p className="text-[10px] font-mono uppercase text-red-500 tracking-wider">Evaluation Quick-fill (Select for Demo)</p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => autofillCredentials('applicant')}
                  className="px-2 py-2 text-center text-[10px] bg-zinc-900 hover:bg-zinc-850 rounded border border-zinc-800 text-zinc-300 font-mono"
                >
                  Applicant Session
                </button>
                <button
                  type="button"
                  onClick={() => autofillCredentials('coordinator')}
                  className="px-2 py-2 text-center text-[10px] bg-zinc-900 hover:bg-zinc-850 rounded border border-zinc-805 text-zinc-305 font-mono"
                >
                  Kuwar (Admin)
                </button>
              </div>
            </div>
          </div>

          {/* Core Login form */}
          <div className="p-6 bg-zinc-950 border border-zinc-900 rounded-lg flex flex-col justify-center">
            <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs font-sans">
              
              {loginError && (
                <div className="p-3 bg-red-950/20 border border-red-900/30 rounded text-red-500 flex items-center space-x-2">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}

              <div className="space-y-1">
                <label className="text-zinc-400 font-medium flex items-center space-x-1">
                  <Mail className="w-3.5 h-3.5 text-zinc-500" />
                  <span>Registered Email</span>
                </label>
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. bhoomiibhardwajj@gmail.com"
                  className="w-full bg-zinc-950 border border-zinc-900 text-white rounded p-3 focus:outline-none focus:border-red-600 text-xs"
                />
              </div>

              <div className="space-y-1 relative">
                <div className="flex justify-between">
                  <label className="text-zinc-400 font-medium flex items-center space-x-1">
                    <Lock className="w-3.5 h-3.5 text-zinc-500" />
                    <span>Portal Password</span>
                  </label>
                </div>
                <div className="relative">
                  <input 
                    type={showPassword ? "text" : "password"} 
                    required
                    value={password}
                    onFocus={() => setIsPasswordFocused(true)}
                    onBlur={() => setIsPasswordFocused(false)}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter security key"
                    className="w-full bg-zinc-950 border border-zinc-900 text-white rounded p-3 pr-10 focus:outline-none focus:border-red-600 text-xs font-mono"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                
                {/* Micro strength visual bar */}
                {(isPasswordFocused || password) && (
                  <div className="pt-2 space-y-1">
                    <div className="flex justify-between text-[9px] text-[#71717a] font-mono">
                      <span>Password compliance:</span>
                      <span className="capitalize">{pStrength.label}</span>
                    </div>
                    <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden">
                      <div className={`h-full ${pStrength.color} ${pStrength.width} transition-all duration-300`} />
                    </div>
                  </div>
                )}
              </div>

              <button 
                type="submit"
                className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-mono text-xs uppercase tracking-widest font-extrabold rounded transition-all cursor-pointer flex items-center justify-center space-x-1.5"
              >
                <LogIn className="w-4 h-4" />
                <span>Establish Connection</span>
              </button>
            </form>
          </div>

        </div>

      </div>
    );
  }

  // Calculate weighted rating for the candidate
  const currentWeightedRating = calculateWeightedScore(currentUser.scores);

  // Recharts evaluation data array helper
  const radarData = [
    { subject: 'Technical Skills', value: currentUser.scores.technicalSkills, fullMark: 100 },
    { subject: 'Communication', value: currentUser.scores.communication, fullMark: 100 },
    { subject: 'Leadership', value: currentUser.scores.leadership, fullMark: 100 },
    { subject: 'Execution', value: currentUser.scores.execution, fullMark: 100 },
    { subject: 'Problem Solving', value: currentUser.scores.problemSolving, fullMark: 100 },
    { subject: 'Architecture', value: currentUser.scores.architectureThinking, fullMark: 100 },
  ];

  // Simulator charts data
  const simulatedScoreCalculated = calculateWeightedScore(simScores);
  const simRadarData = [
    { subject: 'Technical Skills', Current: currentUser.scores.technicalSkills, Simulated: simScores.technicalSkills },
    { subject: 'Communication', Current: currentUser.scores.communication, Simulated: simScores.communication },
    { subject: 'Leadership', Current: currentUser.scores.leadership, Simulated: simScores.leadership },
    { subject: 'Execution', Current: currentUser.scores.execution, Simulated: simScores.execution },
    { subject: 'Problem Solving', Current: currentUser.scores.problemSolving, Simulated: simScores.problemSolving },
    { subject: 'Architecture', Current: currentUser.scores.architectureThinking, Simulated: simScores.architectureThinking },
  ];

  // Deliverables mapping data
  const userSubmissions = [
    { key: 'liveWebsite', label: 'Live Website', description: 'Section 07 Milestone 1 requirements: Deployed web build.' },
    { key: 'sourceCode', label: 'Source Code', description: 'Milestone 2 requirements: Pristine repository link containing commit logs.' },
    { key: 'technicalDocumentation', label: 'Technical Documentation', description: 'Milestone 3 requirements: Architecture choices guide.' },
    { key: 'futureRoadmap', label: 'Future Roadmap', description: 'Milestone 4 requirements: Extended architectural plans.' },
    { key: 'techStackExplanation', label: 'Technology Stack Explanation', description: 'Milestone 5 requirements: Component specifications choice rationale.' }
  ];

  // ----------------------------------------------------
  // CORE PORTAL VIEW: LOGGED IN USER
  // ----------------------------------------------------
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in text-white space-y-8">
      
      {/* Session Title Header Banner */}
      <div className="p-6 rounded-xl bg-gradient-to-r from-red-950/20 via-[#0a0a0c] to-black border border-red-900/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
            <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest">
              Active Session • {currentUser.role} portal
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
            Greetings, {currentUser.name}
          </h1>
          <p className="text-xs text-zinc-400 font-mono">
            Registered: {currentUser.email}
          </p>
        </div>

        <div className="flex space-x-3 shrink-0">
          <button
            onClick={() => setActivePortalTab('overview')}
            className={`px-4 py-2 text-xs font-mono uppercase tracking-wider rounded border ${
              activePortalTab === 'overview'
                ? 'bg-red-600 text-white border-red-500'
                : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white'
            }`}
          >
            <Activity className="w-3.5 h-3.5 inline mr-1" />
            Overview
          </button>

          <button
            onClick={() => setActivePortalTab('submissions')}
            className={`px-4 py-2 text-xs font-mono uppercase tracking-wider rounded border ${
              activePortalTab === 'submissions'
                ? 'bg-red-600 text-white border-red-500'
                : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5 inline mr-1" />
            Checklist
          </button>

          <button
            onClick={() => setActivePortalTab('simulator')}
            className={`px-4 py-2 text-xs font-mono uppercase tracking-wider rounded border ${
              activePortalTab === 'simulator'
                ? 'bg-red-600 text-white border-red-500'
                : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white'
            }`}
          >
            <Sliders className="w-3.5 h-3.5 inline mr-1" />
            Simulator
          </button>

          {currentUser.role === 'admin' && (
            <button
              onClick={() => setActivePortalTab('administration')}
              className={`px-4 py-2 text-xs font-mono uppercase tracking-wider rounded border ${
                activePortalTab === 'administration'
                  ? 'bg-red-600 text-white border-red-500 animate-pulse'
                  : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white'
              }`}
            >
              <Settings className="w-3.5 h-3.5 inline mr-1" />
              Manage
            </button>
          )}
        </div>
      </div>

      {/* ----------------------------------------------------
          PORTAL SUB-TAB: USER OVERVIEW HERO & VISUAL CHARTS
          ---------------------------------------------------- */}
      {activePortalTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch animate-fade-in">
          
          {/* Summary Ratings & Pass stats */}
          <div className="lg:col-span-1 p-6 bg-[#0c0c0e] border border-zinc-900 rounded-xl space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-[10px] text-red-500 font-mono uppercase tracking-widest block font-bold">
                Overall Evaluation
              </span>
              <div className="flex items-baseline space-x-2">
                <span className="text-5xl sm:text-6xl font-black font-sans text-white tracking-tight">
                  {currentWeightedRating}
                </span>
                <span className="text-zinc-600 font-mono">/ 100</span>
              </div>

              <div className="p-4 bg-zinc-950 rounded border border-zinc-900 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-zinc-500">Benchmark requirement:</span>
                  <span className="font-bold text-white">85.0</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-zinc-500">Passing status:</span>
                  {currentWeightedRating >= 85 ? (
                    <span className="text-emerald-500 font-bold uppercase tracking-wider flex items-center space-x-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 block animate-pulse" />
                      <span>PASSED</span>
                    </span>
                  ) : (
                    <span className="text-red-500 font-bold uppercase tracking-wider flex items-center space-x-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 block" />
                      <span>IN_REVIEW</span>
                    </span>
                  )}
                </div>
              </div>

              <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                This rating is computed according to the weighted matrix setup inside Section 06 of the official selection handbook parameters. 
              </p>
            </div>

            {/* Micro weighted specs list */}
            <div className="pt-4 border-t border-zinc-900 text-[10px] font-mono text-zinc-500 space-y-1.5">
              <p className="text-red-500 font-bold uppercase mb-1">Applied Weight Protocols:</p>
              <div className="flex justify-between">
                <span>Technical Skills:</span>
                <span>25%</span>
              </div>
              <div className="flex justify-between">
                <span>Communication &amp; Leadership:</span>
                <span>40%</span>
              </div>
              <div className="flex justify-between">
                <span>Execution, Solving, Arch:</span>
                <span>35%</span>
              </div>
            </div>
          </div>

          {/* Recharts Radar Matrix visualizer */}
          <div className="lg:col-span-2 p-6 bg-zinc-950 border border-zinc-900 rounded-xl space-y-4 flex flex-col justify-between">
            <div>
              <h3 className="text-base font-bold font-sans">Dimension Assessment Profile Map</h3>
              <p className="text-xs text-zinc-500 mt-1">
                Visualizing personal scoring mapped perfectly inside the six competencies fields:
              </p>
            </div>

            {/* Radar component drawing */}
            <div className="h-72 w-full mt-4 flex items-center justify-center relative">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                  <PolarGrid stroke="#27272a" />
                  <PolarAngleAxis dataKey="subject" stroke="#71717a" tick={{ fontSize: 10, fill: '#71717a' }} />
                  <PolarRadiusAxis stroke="#3f3f46" angle={30} domain={[0, 100]} />
                  <Radar 
                    name="Applicant Rating" 
                    dataKey="value" 
                    stroke="#dc2626" 
                    fill="#dc2626" 
                    fillOpacity={0.25} 
                  />
                  <Tooltip contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a', color: '#fff', fontSize: '12px' }} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>
      )}

      {/* ----------------------------------------------------
          PORTAL SUB-TAB: CHECKLIST SUBMISSIONS & UPLOADS
          ---------------------------------------------------- */}
      {activePortalTab === 'submissions' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch animate-fade-in">
          
          {/* Submission Tracker List */}
          <div className="lg:col-span-2 space-y-4">
            <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-xl">
              <h3 className="text-base font-bold font-sans">Mandate Checklist Tracker</h3>
              <p className="text-xs text-zinc-500 mt-1">Select any milestone deliverable and use the dashboard tools to submit code assets or update text content:</p>
            </div>

            <div className="space-y-3">
              {userSubmissions.map((milestone) => {
                const currentStatus = currentUser.submissions[milestone.key as keyof typeof currentUser.submissions] as SubmissionStatus;
                
                let badgeColor = 'bg-zinc-900 text-zinc-500 border-zinc-800';
                if (currentStatus === 'APPROVED') badgeColor = 'bg-emerald-950/40 text-emerald-500 border-emerald-900/30';
                if (currentStatus === 'SUBMITTED') badgeColor = 'bg-amber-950/40 text-amber-500 border-amber-900/30';
                if (currentStatus === 'REJECTED') badgeColor = 'bg-red-950/40 text-red-500 border-red-900/30';

                return (
                  <div 
                    key={milestone.key}
                    onClick={() => setSelectedSubItem(milestone.key)}
                    className={`p-4 rounded-lg bg-zinc-950 border transition-all cursor-pointer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                      selectedSubItem === milestone.key ? 'border-red-600 shadow' : 'border-zinc-900 hover:border-zinc-850'
                    }`}
                  >
                    <div>
                      <h4 className="text-sm font-bold text-white flex items-center space-x-2">
                        {selectedSubItem === milestone.key && <span className="w-1.5 h-1.5 rounded-full bg-red-500 block animate-pulse" />}
                        <span>{milestone.label}</span>
                      </h4>
                      <p className="text-xs text-zinc-400 mt-1">{milestone.description}</p>
                    </div>

                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-0.5 rounded border text-[10px] font-mono uppercase ${badgeColor}`}>
                        {currentStatus}
                      </span>
                    </div>

                  </div>
                );
              })}
            </div>
          </div>

          {/* Upload Sandbox Tools Sidepanel */}
          <div className="lg:col-span-1 p-6 bg-[#0c0c0e] border border-zinc-900 rounded-xl space-y-6">
            <div className="space-y-1">
              <span className="text-[10px] uppercase text-red-500 font-mono tracking-widest block font-bold">ACTIVE FILE DEPOSIT</span>
              <h3 className="text-base font-bold font-sans">
                Uploading for "{userSubmissions.find(m => m.key === selectedSubItem)?.label}"
              </h3>
              <p className="text-xs text-zinc-500">Provide system directories, zip binaries, or secure repository credentials:</p>
            </div>

            {uploadSuccessMessage && (
              <div className="p-3 bg-emerald-950/20 border border-emerald-900/40 rounded text-emerald-400 text-xs flex items-center space-x-2 animate-fade-in">
                <CheckCircle className="w-4 h-4 shrink-0" />
                <span>{uploadSuccessMessage}</span>
              </div>
            )}

            {/* Custom drag and drop box following specifications rule */}
            <div 
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`p-8 border-2 border-dashed rounded-lg text-center cursor-pointer transition-all ${
                dragActive 
                  ? 'border-red-600 bg-red-950/10' 
                  : 'border-zinc-800 bg-zinc-950 hover:bg-zinc-900'
              }`}
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileSelect} 
                className="hidden" 
              />
              <UploadCloud className="w-8 h-8 text-zinc-500 mx-auto mb-3" />
              <p className="text-xs font-semibold text-white">Drag &amp; drop zip or text files here</p>
              <p className="text-[10px] text-zinc-500 mt-1">or click to browse your workspace</p>
            </div>

            {/* Inline dynamic editor based on selection */}
            {selectedSubItem === 'futureRoadmap' && (
              <div className="space-y-2 pt-4 border-t border-zinc-900 animate-fade-in">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-mono text-zinc-400">Save Roadmap Document:</span>
                </div>
                <textarea
                  rows={6}
                  value={currentUser.roadmapContent || ''}
                  onChange={(e) => onContentUpdate(currentUser.id, 'roadmapContent', e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-900 text-white rounded p-3 focus:outline-none focus:border-red-600 text-[11px] font-mono leading-relaxed"
                  placeholder="Enter custom V2 expansion plans..."
                />
                <button
                  onClick={() => triggerMockUpload('V2_Roadmap_Draft.md')}
                  className="w-full py-2 bg-zinc-900 hover:bg-zinc-850 rounded border border-zinc-800 text-[11px] font-mono uppercase text-zinc-300"
                >
                  Encrypt &amp; Sync Draft
                </button>
              </div>
            )}

            {selectedSubItem === 'technicalDocumentation' && (
              <div className="space-y-2 pt-4 border-t border-zinc-900 animate-fade-in">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-mono text-zinc-400">System Architecture Notes:</span>
                </div>
                <textarea
                  rows={6}
                  value={currentUser.architectureNotes || ''}
                  onChange={(e) => onContentUpdate(currentUser.id, 'architectureNotes', e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-900 text-white rounded p-3 focus:outline-none focus:border-red-600 text-[11px] font-mono leading-relaxed"
                  placeholder="Paste Markdown document detailing choices..."
                />
                <button
                  onClick={() => triggerMockUpload('Arch_Decisions.md')}
                  className="w-full py-2 bg-zinc-900 hover:bg-zinc-850 rounded border border-zinc-805 text-[11px] font-mono uppercase text-zinc-300"
                >
                  Encrypt &amp; Sync Decisions
                </button>
              </div>
            )}

          </div>
        </div>
      )}

      {/* ----------------------------------------------------
          PORTAL SUB-TAB: CALCULATED GRADES SIMULATOR
          ---------------------------------------------------- */}
      {activePortalTab === 'simulator' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch animate-fade-in">
          
          {/* Sliders panel */}
          <div className="lg:col-span-1.5 p-6 bg-[#0c0c0e] border border-zinc-900 rounded-xl space-y-6">
            <div className="space-y-1">
              <span className="text-[10px] uppercase text-red-500 font-mono tracking-widest block font-bold">COMPUTATION SIMULATOR</span>
              <h3 className="text-base font-bold font-sans">Grade Projection Tool</h3>
              <p className="text-xs text-zinc-500">Drag sliders to immediately visualize how improving individual metrics triggers composite success:</p>
            </div>

            <div className="space-y-4 text-xs font-sans">
              
              <div className="space-y-1">
                <div className="flex justify-between font-mono text-[11px]">
                  <span>Technical Skills (25% Weight)</span>
                  <span className="text-red-500 font-bold">{simScores.technicalSkills} / 100</span>
                </div>
                <input 
                  type="range" min="0" max="100"
                  value={simScores.technicalSkills}
                  onChange={(e) => setSimScores({ ...simScores, technicalSkills: Number(e.target.value) })}
                  className="w-full accent-red-600 cursor-pointer h-1.5 bg-zinc-900 rounded-full"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between font-mono text-[11px]">
                  <span>Communication (20% Weight)</span>
                  <span className="text-red-500 font-bold">{simScores.communication} / 100</span>
                </div>
                <input 
                  type="range" min="0" max="100"
                  value={simScores.communication}
                  onChange={(e) => setSimScores({ ...simScores, communication: Number(e.target.value) })}
                  className="w-full accent-red-600 cursor-pointer h-1.5 bg-zinc-900 rounded-full"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between font-mono text-[11px]">
                  <span>Leadership (20% Weight)</span>
                  <span className="text-red-500 font-bold">{simScores.leadership} / 100</span>
                </div>
                <input 
                  type="range" min="0" max="100"
                  value={simScores.leadership}
                  onChange={(e) => setSimScores({ ...simScores, leadership: Number(e.target.value) })}
                  className="w-full accent-red-600 cursor-pointer h-1.5 bg-zinc-900 rounded-full"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between font-mono text-[11px]">
                  <span>Execution Quality (15% Weight)</span>
                  <span className="text-red-500 font-bold">{simScores.execution} / 100</span>
                </div>
                <input 
                  type="range" min="0" max="100"
                  value={simScores.execution}
                  onChange={(e) => setSimScores({ ...simScores, execution: Number(e.target.value) })}
                  className="w-full accent-red-600 cursor-pointer h-1.5 bg-zinc-900 rounded-full"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between font-mono text-[11px]">
                  <span>Problem Solving (10% Weight)</span>
                  <span className="text-red-500 font-bold">{simScores.problemSolving} / 100</span>
                </div>
                <input 
                  type="range" min="0" max="100"
                  value={simScores.problemSolving}
                  onChange={(e) => setSimScores({ ...simScores, problemSolving: Number(e.target.value) })}
                  className="w-full accent-red-600 cursor-pointer h-1.5 bg-zinc-900 rounded-full"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between font-mono text-[11px]">
                  <span>Architecture Thinking (10% Weight)</span>
                  <span className="text-red-500 font-bold">{simScores.architectureThinking} / 100</span>
                </div>
                <input 
                  type="range" min="0" max="100"
                  value={simScores.architectureThinking}
                  onChange={(e) => setSimScores({ ...simScores, architectureThinking: Number(e.target.value) })}
                  className="w-full accent-red-600 cursor-pointer h-1.5 bg-zinc-900 rounded-full"
                />
              </div>

              <button
                onClick={() => {
                  onScoreUpdate(currentUser.id, simScores);
                  alert('Projection settings applied as candidate scores.');
                }}
                className="w-full py-2 bg-red-600 hover:bg-red-700 text-white font-mono text-[11px] uppercase tracking-wider font-extrabold rounded"
              >
                Apply Projection as Target Scores
              </button>

            </div>
          </div>

          {/* Interactive Comparison charts visualization panel */}
          <div className="lg:col-span-1.5 p-6 bg-zinc-950 border border-zinc-900 rounded-xl space-y-6 flex flex-col justify-between">
            <div className="space-y-1">
              <h3 className="text-base font-bold">Simulated Projection Analytics</h3>
              <p className="text-xs text-zinc-500">Comparing current ratings directly against simulated settings:</p>
            </div>

            {/* Large simulated overall score result */}
            <div className="flex items-center justify-between p-4 bg-[#121214] border border-zinc-900 rounded-lg">
              <div>
                <span className="text-xs text-zinc-505 block">Projected Total:</span>
                <span className="text-4xl font-extrabold font-mono text-white">{simulatedScoreCalculated}</span>
              </div>
              <div className="text-right">
                <span className="text-xs text-zinc-500 block">Required Status:</span>
                {simulatedScoreCalculated >= 85 ? (
                  <span className="px-3 py-1 bg-emerald-950/40 text-emerald-500 border border-emerald-990 rounded text-[10px] font-mono uppercase font-bold tracking-wider block mt-1 animate-pulse">
                    PASSED_SIM
                  </span>
                ) : (
                  <span className="px-3 py-1 bg-red-950/40 text-red-500 border border-red-900 rounded text-[10px] font-mono uppercase font-bold tracking-wider block mt-1">
                    IN_REVIEW
                  </span>
                )}
              </div>
            </div>

            {/* Recharts Area/Bar comparative view */}
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={simRadarData} margin={{ top: 20, right: 10, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f1f23" />
                  <XAxis dataKey="subject" tick={{ fontSize: 9, fill: '#71717a' }} />
                  <YAxis tick={{ fontSize: 9, fill: '#71717a' }} domain={[0, 100]} />
                  <Tooltip contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a', fontSize: '11px' }} />
                  <Legend tick={{ fontSize: 10 }} />
                  <Bar dataKey="Current" fill="#71717a" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="Simulated" fill="#dc2626" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>
      )}

      {/* ----------------------------------------------------
          PORTAL SUB-TAB: COORIDNATOR ADMINISTRATION (KUWAR VIEW)
          ---------------------------------------------------- */}
      {activePortalTab === 'administration' && currentUser.role === 'admin' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch animate-fade-in">
          
          {/* Applicants controller list */}
          <div className="lg:col-span-1 bg-[#0c0c0e] border border-zinc-900 p-6 rounded-xl space-y-4">
            <h3 className="text-sm font-mono text-red-500 uppercase tracking-widest font-bold">Applicant Queue</h3>
            <p className="text-xs text-zinc-500">Monitor and update scoring metrics of all ecosystem candidates:</p>

            <div className="space-y-2">
              {candidatesList.map((cand) => {
                const weighted = calculateWeightedScore(cand.scores);
                return (
                  <div 
                    key={cand.id}
                    onClick={() => setAdminSelectedCandidateId(cand.id)}
                    className={`p-3 rounded border transition-all cursor-pointer flex justify-between items-center ${
                      adminSelectedCandidateId === cand.id 
                        ? 'border-red-600 bg-red-950/10' 
                        : 'border-zinc-900 bg-zinc-950 hover:bg-zinc-900'
                    }`}
                  >
                    <div>
                      <h4 className="text-xs font-bold text-white">{cand.name}</h4>
                      <p className="text-[10px] text-zinc-500">{cand.email}</p>
                    </div>

                    <div className="text-right">
                      <span className="text-xs font-mono font-bold block">{weighted}</span>
                      <span className="text-[9px] text-zinc-500 uppercase font-mono">{cand.role}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Dynamic candidate evaluation deck */}
          <div className="lg:col-span-2 p-6 bg-zinc-950 border border-zinc-900 rounded-xl space-y-6">
            {(() => {
              const selectedCand = candidatesList.find(c => c.id === adminSelectedCandidateId) || candidatesList[0];
              if (!selectedCand) return <p className="text-xs text-zinc-500">Select candidate to write updates.</p>;
              
              const calculatedScore = calculateWeightedScore(selectedCand.scores);

              return (
                <div className="space-y-6 animate-fade-in">
                  
                  {/* Title card */}
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b border-zinc-900 pb-4 gap-4">
                    <div>
                      <h3 className="text-lg font-bold">Review Deck: {selectedCand.name}</h3>
                      <p className="text-xs text-zinc-400 font-mono">Email: {selectedCand.email}</p>
                    </div>
                    
                    <div className="text-left sm:text-right">
                      <span className="text-[10px] text-zinc-500 font-mono block">COMPUTED GRADE:</span>
                      <span className="text-2xl font-black text-red-500 font-mono">{calculatedScore} / 100</span>
                    </div>
                  </div>

                  {/* Submission actions */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-widest">Grading Milestones Controls:</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-sans">
                      {Object.keys(selectedCand.submissions).map((key) => {
                        const curStatus = selectedCand.submissions[key as keyof typeof selectedCand.submissions];
                        return (
                          <div key={key} className="p-3 bg-zinc-900 border border-zinc-800 rounded flex justify-between items-center text-[11px]">
                            <span className="capitalize font-medium">{key.replace(/([A-Z])/g, ' $1')}</span>
                            <div className="flex items-center space-x-1">
                              <button
                                onClick={() => onStatusUpdate(selectedCand.id, key, 'APPROVED')}
                                className={`p-1 rounded ${curStatus === 'APPROVED' ? 'bg-emerald-600 text-white' : 'bg-zinc-950 text-zinc-500 hover:text-white'}`}
                                title="Approve deliverable"
                              >
                                <Check className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => onStatusUpdate(selectedCand.id, key, 'REJECTED')}
                                className={`p-1 rounded ${curStatus === 'REJECTED' ? 'bg-red-600 text-white' : 'bg-zinc-950 text-zinc-505 hover:text-white'}`}
                                title="Reject deliverable"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => onStatusUpdate(selectedCand.id, key, 'PENDING')}
                                className={`p-1 rounded ${curStatus === 'PENDING' ? 'bg-zinc-700 text-white' : 'bg-zinc-955 text-zinc-500 hover:text-white'}`}
                                title="Mark pending"
                              >
                                <Compass className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Manual Coordinator Overrides */}
                  <div className="space-y-4 pt-4 border-t border-zinc-900 text-xs">
                    <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-widest">Coordinator Overrides (Direct scoring adjustments):</h4>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-zinc-500">Technical Skills Grade (25%)</label>
                        <input 
                          type="number" max="100" min="0" value={selectedCand.scores.technicalSkills}
                          onChange={(e) => onScoreUpdate(selectedCand.id, { ...selectedCand.scores, technicalSkills: Number(e.target.value) })}
                          className="w-full bg-zinc-900 border border-zinc-800 text-white text-xs p-2 rounded focus:outline-none focus:border-red-600"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-zinc-500">Communication Grade (20%)</label>
                        <input 
                          type="number" max="100" min="0" value={selectedCand.scores.communication}
                          onChange={(e) => onScoreUpdate(selectedCand.id, { ...selectedCand.scores, communication: Number(e.target.value) })}
                          className="w-full bg-zinc-900 border border-zinc-800 text-white text-xs p-2 rounded focus:outline-none focus:border-red-600"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-zinc-505">Leadership Grade (20%)</label>
                        <input 
                          type="number" max="100" min="0" value={selectedCand.scores.leadership}
                          onChange={(e) => onScoreUpdate(selectedCand.id, { ...selectedCand.scores, leadership: Number(e.target.value) })}
                          className="w-full bg-zinc-900 border border-zinc-805 text-white text-xs p-2 rounded focus:outline-none focus:border-red-600"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-zinc-500">Execution Grade (15%)</label>
                        <input 
                          type="number" max="100" min="0" value={selectedCand.scores.execution}
                          onChange={(e) => onScoreUpdate(selectedCand.id, { ...selectedCand.scores, execution: Number(e.target.value) })}
                          className="w-full bg-zinc-900 border border-zinc-800 text-white text-xs p-2 rounded focus:outline-none focus:border-red-600"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Saved texts view */}
                  {(selectedCand.roadmapContent || selectedCand.architectureNotes) && (
                    <div className="pt-4 border-t border-zinc-900 space-y-4">
                      <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-widest">Applicant Workspace Drafts:</h4>
                      
                      {selectedCand.architectureNotes && (
                        <div className="p-3 bg-zinc-900 border border-zinc-800 rounded">
                          <p className="text-[10px] font-mono text-red-500 mb-1 uppercase">Saved Architecture Blueprint Notes:</p>
                          <p className="text-[11px] font-mono text-zinc-300 whitespace-pre-line leading-relaxed">{selectedCand.architectureNotes}</p>
                        </div>
                      )}

                      {selectedCand.roadmapContent && (
                        <div className="p-3 bg-zinc-900 border border-zinc-800 rounded">
                          <p className="text-[10px] font-mono text-red-500 mb-1 uppercase">Saved V2 Roadmap Proposal:</p>
                          <p className="text-[11px] font-mono text-zinc-300 whitespace-pre-line leading-relaxed">{selectedCand.roadmapContent}</p>
                        </div>
                      )}
                    </div>
                  )}

                </div>
              );
            })()}
          </div>

        </div>
      )}

    </div>
  );
}
