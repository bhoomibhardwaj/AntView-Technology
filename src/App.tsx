/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PublicPages from './components/PublicPages';
import CTOPortal from './components/CTOPortal';
import { INITIAL_CANDIDATES } from './data';
import { Candidate, SubmissionStatus } from './types';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<Candidate | null>(null);
  
  // Real active candidate state manager
  const [candidatesList, setCandidatesList] = useState<Candidate[]>(INITIAL_CANDIDATES);

  // Authentication validation logic
  const handleLogin = (email: string, pass: string): boolean => {
    // Standard secure-simulated checks
    const targetUser = candidatesList.find(c => c.email.toLowerCase() === email.toLowerCase());
    
    // Allow any candidate login with matching accounts for prompt testing
    if (targetUser) {
      setIsLoggedIn(true);
      setCurrentUser(targetUser);
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setCurrentTab('home');
  };

  // Immediate applicant sign-up registration
  const handleRegisterCandidate = (name: string, email: string) => {
    // Avoid double registrations
    const exists = candidatesList.some(c => c.email.toLowerCase() === email.toLowerCase());
    if (exists) return;

    const newCandidate: Candidate = {
      id: `cand-${Date.now()}`,
      name,
      email,
      role: 'candidate',
      scores: {
        technicalSkills: 75,
        communication: 75,
        leadership: 75,
        execution: 70,
        problemSolving: 75,
        architectureThinking: 70
      },
      submissions: {
        liveWebsite: 'PENDING',
        sourceCode: 'PENDING',
        technicalDocumentation: 'PENDING',
        futureRoadmap: 'PENDING',
        techStackExplanation: 'PENDING'
      }
    };

    setCandidatesList(prev => [...prev, newCandidate]);
  };

  // Coordinator grading actions / Candidate submittals
  const handleStatusUpdate = (candidateId: string, milestoneKey: string, status: SubmissionStatus) => {
    setCandidatesList(prev => prev.map(cand => {
      if (cand.id === candidateId) {
        const updatedSubmissions = {
          ...cand.submissions,
          [milestoneKey]: status
        };
        const updated = { ...cand, submissions: updatedSubmissions };
        
        // Reflect live updates on actively logged in sessions
        if (currentUser && currentUser.id === candidateId) {
          setCurrentUser(updated);
        }
        return updated;
      }
      return cand;
    }));
  };

  // Live Scores update handler
  const handleScoreUpdate = (candidateId: string, updatedScores: any) => {
    setCandidatesList(prev => prev.map(cand => {
      if (cand.id === candidateId) {
        const updated = {
          ...cand,
          scores: { ...updatedScores }
        };
        
        if (currentUser && currentUser.id === candidateId) {
          setCurrentUser(updated);
        }
        return updated;
      }
      return cand;
    }));
  };

  // Live draft/markdown update helper inside Candidate Portal
  const handleContentUpdate = (
    candidateId: string, 
    field: 'roadmapContent' | 'architectureNotes', 
    content: string
  ) => {
    setCandidatesList(prev => prev.map(cand => {
      if (cand.id === candidateId) {
        const updated = {
          ...cand,
          [field]: content
        };
        
        if (currentUser && currentUser.id === candidateId) {
          setCurrentUser(updated);
        }
        return updated;
      }
      return cand;
    }));
  };

  const openPortal = () => {
    setCurrentTab('portal');
  };

  return (
    <div className="min-h-screen bg-[#070708] flex flex-col justify-between font-sans selection:bg-red-650 selection:text-white">
      
      {/* Universal Desktop & Mobile Header */}
      <Navbar 
        currentTab={currentTab} 
        setCurrentTab={setCurrentTab}
        isLoggedIn={isLoggedIn}
        currentUser={currentUser}
        onLogout={handleLogout}
        openPortal={openPortal}
      />

      {/* Main Core Router Workspace */}
      <main className="flex-grow">
        {currentTab === 'portal' ? (
          <CTOPortal 
            isLoggedIn={isLoggedIn}
            currentUser={currentUser}
            candidatesList={candidatesList}
            onLogin={handleLogin}
            onLogout={handleLogout}
            onStatusUpdate={handleStatusUpdate}
            onScoreUpdate={handleScoreUpdate}
            onContentUpdate={handleContentUpdate}
          />
        ) : (
          <PublicPages 
            currentTab={currentTab}
            setCurrentTab={setCurrentTab}
            openPortal={openPortal}
            onRegisterCandidate={handleRegisterCandidate}
          />
        )}
      </main>

      {/* Corporate Acknowledgement Footer */}
      <Footer 
        setCurrentTab={setCurrentTab}
        openPortal={openPortal}
      />

    </div>
  );
}
