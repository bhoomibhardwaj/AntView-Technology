/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ServiceItem, CareerItem, PortfolioItem, Candidate } from './types';

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-dev',
    title: 'Web Development',
    description: 'Modern, highly performant web applications using state-of-the-art architectures, serverless integrations, and pristine typography.',
    tag: 'NextJS, React, TS, TailWind'
  },
  {
    id: 'mobile-dev',
    title: 'Mobile App Development',
    description: 'Cross-platform native iOS & Android applications with seamless animations, offline capabilities, and high-performance local storage.',
    tag: 'React Native, Flutter, Swift'
  },
  {
    id: 'uiux-design',
    title: 'UI/UX Design',
    description: 'Research-driven, pixel-perfect user interfaces engineered with robust spatial grid concepts and responsive components.',
    tag: 'Figma, Design Systems'
  },
  {
    id: 'ai-solutions',
    title: 'AI Solutions',
    description: 'Intelligent process automation and custom machine-learning products powered by industry-leading LLMs and agent networks.',
    tag: 'Gemini API, PyTorch'
  },
  {
    id: 'automation',
    title: 'Business Automation',
    description: 'Scalable automation pipelines for high-traffic processes, removing operational friction and maximizing accuracy.',
    tag: 'Node.js, Rust, Go'
  },
  {
    id: 'saas-development',
    title: 'SaaS Development',
    description: 'Scalable software-as-a-service platforms configured with robust tenant isolation, stripe billing, and enterprise controls.',
    tag: 'Cloud-Native, PostgreSQL'
  },
  {
    id: 'custom-software',
    title: 'Custom Software',
    description: 'Bespoke solutions custom-engineered to meet specific, high-stakes technical and compliance requirements.',
    tag: 'Bare Metal, C++, Go'
  }
];

export const PORTFOLIO: PortfolioItem[] = [
  {
    id: 'p1',
    title: 'Quantum Portal',
    client: 'Quantum Labs',
    category: 'Full-Stack Ecosystem Platform',
    metric: '99.98% System Uptime',
    description: 'A unified developer collaboration ecosystem built for high-throughput interaction tracking, token incentives, and live project distribution.',
    imageColor: 'from-blue-600 to-indigo-900'
  },
  {
    id: 'p2',
    title: 'Stripe-Grade FinTech Engine',
    client: 'Apex Capital',
    category: 'High Performance Payments',
    metric: '<14ms API Latency',
    description: 'A highly secure and audited multi-currency accounting clearinghouse capable of processing tens of thousands of concurrent operations per second.',
    imageColor: 'from-emerald-600 to-teal-900'
  },
  {
    id: 'p3',
    title: 'Linear-Inspired Issue Tracker',
    client: 'Velocity Software',
    category: 'Collaboration Tool',
    metric: '4.9/5 User Rating',
    description: 'A lightning-fast workspace manager with extreme keyboard navigability, optimistic updates, and offline transaction synchronization.',
    imageColor: 'from-orange-500 to-red-805'
  }
];

export const CAREERS: CareerItem[] = [
  {
    id: 'cto',
    title: 'Chief Technology Officer (CTO)',
    department: 'Executive Leadership',
    location: 'Singapore (Hybrid) / Quantum Labs Network',
    type: 'Full-time / Founding Member',
    description: 'Lead all technical initiatives across Antview Technologies. Identify, recruit, and mentor developers, actively define the tech strategy, and shape the long-term technology roadmap.',
    requirements: [
      'Proven leadership in technical architecture and multi-team execution',
      'Strong foundations in modern frontend, backend, and cloud architectures',
      'Demonstrated experience shipping high-quality, production-ready software',
      'Ability to make high-stakes architectural decision with speed and conviction',
      'Active participant in the Quantum Labs selection challenge'
    ]
  },
  {
    id: 'lead-arch',
    title: 'Senior Systems Architect',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
    description: 'Design robust, distributed architectures for Fortune 500 clients and high-growth scale-ups under the Antview and Quantum banner.',
    requirements: [
      '8+ years of hands-on software development experience',
      'Deep knowledge of PostgreSQL, Node.js, Rust, or Go',
      'Experience setting up multi-region Kubernetes deployments'
    ]
  },
  {
    id: 'react-dev',
    title: 'Senior Frontend Engineer',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
    description: 'Build gorgeous, high-fidelity responsive user interfaces inspired by global leaders like Apple, Stripe, and Vercel.',
    requirements: [
      'Expert knowledge of React, TypeScript, and Tailwind CSS',
      'Eye for motion design, micro-animations, and visual polish',
      'Strong documentation and communication guidelines'
    ]
  }
];

export const INITIAL_CANDIDATES: Candidate[] = [
  // Default logged in user representing current applicant session
  {
    id: 'user-cand',
    name: 'Bhoomi Bhardwaj',
    email: 'bhoomiibhardwajj@gmail.com',
    role: 'candidate',
    scores: {
      technicalSkills: 88, // 25%
      communication: 92, // 20%
      leadership: 85, // 20%
      execution: 90, // 15%
      problemSolving: 84, // 10%
      architectureThinking: 95 // 10%
    },
    submissions: {
      liveWebsite: 'APPROVED',
      sourceCode: 'APPROVED',
      technicalDocumentation: 'SUBMITTED',
      futureRoadmap: 'PENDING',
      techStackExplanation: 'PENDING'
    },
    roadmapContent: `### V2 Technical Roadmap Proposal - Antview CTO Challenge

#### Phase 1: Real-Time Sync & Collaboration (Month 1-2)
- Reconstruct the state synchronizer using secure WebSockets / Firebase Firestore listener.
- Implement server-side optimistic locking to prevent concurrent editing conflicts on applicant records.

#### Phase 2: Autonomous Code Audit Pipeline (Month 3-4)
- Introduce a secure agent sandbox running specialized AST evaluations.
- Integrate DeepSeek and Gemini API to generate instant feedback reports for uploaded codebases.
`,
    architectureNotes: `### Platform Architectural Blueprint

The proposed portal utilizes a highly isolated modern micro-frontend approach.
- **Client Tier**: single page React 19 application optimized with Vite (Fast-load, high-performance CJS server packaging).
- **Security Control**: Role-based access constraints routing candidate queries securely inside memory, fully isolated from client injection vectors.
- **Analytics engine**: recharts rendering engine utilizing responsive containers to display evaluation matrices.
`
  },
  // Admin / Selection Panel Member (Kuwar Aman Maurya)
  {
    id: 'admin-kuwar',
    name: 'Kuwar Aman Maurya',
    email: 'kuwar@quantumlabs.com',
    role: 'admin',
    scores: {
      technicalSkills: 100,
      communication: 100,
      leadership: 100,
      execution: 100,
      problemSolving: 100,
      architectureThinking: 100
    },
    submissions: {
      liveWebsite: 'APPROVED',
      sourceCode: 'APPROVED',
      technicalDocumentation: 'APPROVED',
      futureRoadmap: 'APPROVED',
      techStackExplanation: 'APPROVED'
    }
  },
  // Other mock applicants to visualize group mechanics in Admin Portal
  {
    id: 'cand-2',
    name: 'Sarah Jenkins',
    email: 'sarah.j@tech.io',
    role: 'candidate',
    scores: {
      technicalSkills: 82,
      communication: 95,
      leadership: 88,
      execution: 80,
      problemSolving: 90,
      architectureThinking: 85
    },
    submissions: {
      liveWebsite: 'APPROVED',
      sourceCode: 'SUBMITTED',
      technicalDocumentation: 'PENDING',
      futureRoadmap: 'PENDING',
      techStackExplanation: 'PENDING'
    }
  },
  {
    id: 'cand-3',
    name: 'Linus Zhao',
    email: 'linus.z@systems.net',
    role: 'candidate',
    scores: {
      technicalSkills: 96,
      communication: 74,
      leadership: 76,
      execution: 94,
      problemSolving: 95,
      architectureThinking: 92
    },
    submissions: {
      liveWebsite: 'APPROVED',
      sourceCode: 'APPROVED',
      technicalDocumentation: 'APPROVED',
      futureRoadmap: 'APPROVED',
      techStackExplanation: 'APPROVED'
    }
  },
  {
    id: 'cand-4',
    name: 'Maya Al-Mansoor',
    email: 'maya@almansoor.tech',
    role: 'candidate',
    scores: {
      technicalSkills: 90,
      communication: 88,
      leadership: 92,
      execution: 85,
      problemSolving: 88,
      architectureThinking: 89
    },
    submissions: {
      liveWebsite: 'APPROVED',
      sourceCode: 'APPROVED',
      technicalDocumentation: 'SUBMITTED',
      futureRoadmap: 'SUBMITTED',
      techStackExplanation: 'SUBMITTED'
    }
  }
];
