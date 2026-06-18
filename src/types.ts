/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Candidate {
  id: string;
  name: string;
  email: string;
  role: 'candidate' | 'admin';
  scores: {
    technicalSkills: number; // 25% weight
    communication: number; // 20% weight
    leadership: number; // 20% weight
    execution: number; // 15% weight
    problemSolving: number; // 10% weight
    architectureThinking: number; // 10% weight
  };
  submissions: {
    liveWebsite: SubmissionStatus;
    sourceCode: SubmissionStatus;
    technicalDocumentation: SubmissionStatus;
    futureRoadmap: SubmissionStatus;
    techStackExplanation: SubmissionStatus;
  };
  roadmapContent?: string;
  architectureNotes?: string;
}

export type SubmissionStatus = 'PENDING' | 'SUBMITTED' | 'APPROVED' | 'REJECTED';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  tag: string;
}

export interface CareerItem {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  requirements: string[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  client: string;
  category: string;
  metric: string;
  description: string;
  imageColor: string;
}
