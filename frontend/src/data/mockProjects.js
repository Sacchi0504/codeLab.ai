export const INITIAL_ROOMS = [
  {
    _id: 'room-alpha-neural',
    name: 'Neural Engine Real-time Visualizer',
    description: 'High-performance interactive canvas for neural layer weight updates with WebGL and WebSockets.',
    language: 'javascript',
    owner: {
      _id: 'usr_demo_8829',
      name: 'Alex Chen',
      email: 'alex.chen@codelab.ai',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
    },
    users: [
      {
        _id: 'usr_demo_8829',
        name: 'Alex Chen',
        email: 'alex.chen@codelab.ai',
        role: 'Host',
        color: '#8B5CF6',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        activeFile: 'index.js',
        cursor: { line: 18, col: 4 }
      },
      {
        _id: 'usr_02',
        name: 'Elena Rostova',
        email: 'elena@codelab.ai',
        role: 'Frontend Architect',
        color: '#38BDF8',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
        activeFile: 'App.jsx',
        cursor: { line: 24, col: 12 }
      },
      {
        _id: 'usr_03',
        name: 'Marcus Brody',
        email: 'marcus@codelab.ai',
        role: 'AI Engineer',
        color: '#34D399',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
        activeFile: 'index.js',
        cursor: { line: 36, col: 2 }
      },
      {
        _id: 'usr_04',
        name: 'Sofia Silva',
        email: 'sofia@codelab.ai',
        role: 'Systems Engineer',
        color: '#F472B6',
        avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
        activeFile: 'styles.css',
        cursor: { line: 12, col: 8 }
      }
    ],
    status: 'Live',
    visibility: 'Private',
    lastActive: '2 minutes ago',
    activePeersCount: 4,
    tags: ['WebGL', 'AI', 'Fullstack']
  },
  {
    _id: 'room-beta-quant',
    name: 'Distributed Token Bucket Rate Limiter',
    description: 'Redis and Leaky Token bucket algorithm implementation with sub-millisecond sliding window synchronization.',
    language: 'typescript',
    owner: {
      _id: 'usr_03',
      name: 'Marcus Brody',
      email: 'marcus@codelab.ai',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
    },
    users: [
      {
        _id: 'usr_demo_8829',
        name: 'Alex Chen',
        email: 'alex.chen@codelab.ai',
        role: 'Collaborator',
        color: '#8B5CF6',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
      },
      {
        _id: 'usr_03',
        name: 'Marcus Brody',
        email: 'marcus@codelab.ai',
        role: 'Host',
        color: '#34D399',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
      }
    ],
    status: 'Live',
    visibility: 'Public',
    lastActive: '14 minutes ago',
    activePeersCount: 2,
    tags: ['TypeScript', 'Redis', 'Algorithms']
  },
  {
    _id: 'room-gamma-agent',
    name: 'Autonomous Code Refactoring Agent',
    description: 'Multi-step AST transformation engine detecting code smells and auto-generating unit test suites.',
    language: 'javascript',
    owner: {
      _id: 'usr_demo_8829',
      name: 'Alex Chen',
      email: 'alex.chen@codelab.ai',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
    },
    users: [
      {
        _id: 'usr_demo_8829',
        name: 'Alex Chen',
        email: 'alex.chen@codelab.ai',
        role: 'Host',
        color: '#8B5CF6',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
      },
      {
        _id: 'usr_02',
        name: 'Elena Rostova',
        email: 'elena@codelab.ai',
        role: 'Reviewer',
        color: '#38BDF8',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80'
      }
    ],
    status: 'Idle',
    visibility: 'Private',
    lastActive: '1 hour ago',
    activePeersCount: 1,
    tags: ['AST', 'Babel', 'Testing']
  },
  {
    _id: 'room-delta-canvas',
    name: 'Collaborative Whiteboard & Shaders',
    description: 'WebGL raymarching experiment shared across 5 developers for creative coding and generative art.',
    language: 'javascript',
    owner: {
      _id: 'usr_04',
      name: 'Sofia Silva',
      email: 'sofia@codelab.ai',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80'
    },
    users: [
      {
        _id: 'usr_04',
        name: 'Sofia Silva',
        email: 'sofia@codelab.ai',
        role: 'Host',
        color: '#F472B6',
        avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80'
      }
    ],
    status: 'Idle',
    visibility: 'Public',
    lastActive: 'Yesterday',
    activePeersCount: 0,
    tags: ['WebGL', 'GLSL', 'Art']
  }
];

export const STARTER_TEMPLATES = [
  {
    id: 'tpl-react-vite',
    name: 'React 19 + Tailwind',
    category: 'Frontend',
    icon: 'ri-reactjs-line',
    badge: 'Popular',
    description: 'Modern component-driven sandbox with hot module reloading and instant DOM rendering.',
    language: 'javascript'
  },
  {
    id: 'tpl-node-api',
    name: 'Node.js Microservice',
    category: 'Backend',
    icon: 'ri-server-line',
    badge: 'Fast',
    description: 'Express.js microservice architecture with mock database and REST endpoints.',
    language: 'javascript'
  },
  {
    id: 'tpl-ts-algo',
    name: 'TypeScript Algorithm Lab',
    category: 'Algorithms',
    icon: 'ri-code-box-line',
    badge: 'Strict Types',
    description: 'Data structures, complexity profiling, and benchmark timers ready out of the box.',
    language: 'typescript'
  },
  {
    id: 'tpl-webgl-canvas',
    name: 'Creative Canvas / WebGL',
    category: 'Graphics',
    icon: 'ri-palette-line',
    badge: 'Visual',
    description: 'High-FPS HTML5 canvas with vector mathematics and animation frame loops.',
    language: 'javascript'
  }
];

export const RECENT_ACTIVITIES = [
  {
    id: 'act-1',
    user: 'Elena Rostova',
    action: 'joined room',
    target: 'Neural Engine Real-time Visualizer',
    time: '4 mins ago',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    type: 'join'
  },
  {
    id: 'act-2',
    user: 'CodeLab AI',
    action: 'generated component',
    target: 'App.jsx in Neural Engine',
    time: '12 mins ago',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=CodeLabAI',
    type: 'ai'
  },
  {
    id: 'act-3',
    user: 'Marcus Brody',
    action: 'executed test suite',
    target: 'Distributed Rate Limiter (Passing: 18/18)',
    time: '28 mins ago',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    type: 'run'
  },
  {
    id: 'act-4',
    user: 'Sofia Silva',
    action: 'shared snippet in chat',
    target: 'styles.css (Theme variables)',
    time: '1 hour ago',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    type: 'chat'
  }
];
