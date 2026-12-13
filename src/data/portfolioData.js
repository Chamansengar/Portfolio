export const COLOR_THEMES = [
  {
    id: 'amber-rose',
    name: 'Amber & Rose',
    primary: '#F59E0B',
    secondary: '#FB7185',
    tertiary: '#38BDF8',
    glow: 'rgba(245, 158, 11, 0.22)',
    bronze: '#2A1B0E'
  },
  {
    id: 'cyan-violet',
    name: 'Cyan & Violet',
    primary: '#06B6D4',
    secondary: '#A855F7',
    tertiary: '#34D399',
    glow: 'rgba(6, 182, 212, 0.22)',
    bronze: '#111C2D'
  },
  {
    id: 'emerald-sky',
    name: 'Emerald & Sky',
    primary: '#10B981',
    secondary: '#38BDF8',
    tertiary: '#FBBF24',
    glow: 'rgba(16, 185, 129, 0.22)',
    bronze: '#0E241C'
  },
  {
    id: 'crimson-gold',
    name: 'Coral & Gold',
    primary: '#F43F5E',
    secondary: '#FBBF24',
    tertiary: '#818CF8',
    glow: 'rgba(244, 63, 94, 0.22)',
    bronze: '#2B1219'
  }
];

export const HERO_FOCUS_CHIPS = [
  {
    id: 'ai',
    label: 'AI & Forensics',
    headline: 'AI & Full-Stack Engineer building multimodal deepfake forensics & vision pipelines.',
    detail: 'PyTorch, HuggingFace Transformers, MTCNN, Wav2Vec2, and Grad-CAM explainability deployed via FastAPI & Docker.'
  },
  {
    id: 'realtime',
    label: 'WebRTC & CRDT',
    headline: 'Real-Time Systems Builder crafting encrypted P2P video & conflict-free collaborative apps.',
    detail: 'Direct WebRTC meshes with AES Insertable Streams E2EE, Socket.IO signaling, and Yjs CRDT synchronization.'
  },
  {
    id: 'fullstack',
    label: 'MERN & Cloud',
    headline: 'Full-Stack MERN Developer shipping fast, responsive products from database to Vercel.',
    detail: 'React, TypeScript, Node.js, Express, MongoDB, MySQL, Firebase, and AWS cloud exploration.'
  }
];

export const PRINCIPLES = [
  {
    num: '01',
    title: 'Explainable Intelligence',
    description: 'Predictions mean little without trust. I pair neural inference with Grad-CAM heatmaps, acoustic spectrograms, and clear confidence scores.',
    accent: '#F59E0B'
  },
  {
    num: '02',
    title: 'Low-Latency Real-Time',
    description: 'From Yjs CRDT state convergence to direct WebRTC peer meshes, I design interactive flows that stay crisp under concurrent load.',
    accent: '#06B6D4'
  },
  {
    num: '03',
    title: 'Security by Design',
    description: 'End-to-end AES Insertable Streams, bcrypt hashing, and role-based JWT refresh tokens are architected in from commit one.',
    accent: '#A855F7'
  },
  {
    num: '04',
    title: 'Full-Loop Ownership',
    description: 'I take products from model training and FastAPI Docker containers to expressive UIs and live Vercel deployments.',
    accent: '#10B981'
  }
];

export const SELECTED_WORK = [
  {
    id: 'snapate',
    title: 'SnapAte — AI Nutrition & Goal Intelligence',
    categories: ['ai', 'fullstack'],
    featured: true,
    outcome: 'Tracks meals via Gemini vision scanning, computes Mifflin-St Jeor metabolic targets, and visualizes macro trends with live Firestore streaks.',
    tags: ['2026', 'Next.js 15', 'TypeScript', 'Google Genkit', 'Firebase', 'Recharts', 'Tailwind CSS'],
    status: 'LIVE ON VERCEL',
    accent: '#10B981',
    secondary: '#F59E0B',
    repoUrl: 'https://github.com/Chamansengar/SnapAte',
    liveUrl: 'https://snapate.vercel.app/',
    pipeline: ['Meal Photo / Pantry', 'Google Genkit (Gemini)', 'Mifflin-St Jeor & TDEE', 'Firebase Storage & Firestore', 'Recharts & XP Streaks'],
    highlights: [
      'Multimodal AI food scanner estimates dish portions, calories, macros, fiber, and micronutrients via Google Genkit + Gemini.',
      'Clinical BMR, BMI spectrum, TDEE multipliers, and 7,700 kcal/kg Days-to-Goal countdown with 0.25 / 0.50 / 0.75 kg/wk pace toggles and milestone checkpoints.',
      'Real-time Firestore streak engine with automatic daily consistency checks, +20 XP meal gamification, Recharts analytics, and AI Recipe Studio.'
    ],
    mockType: 'snapate'
  },
  {
    id: 'deepfake-web',
    title: 'Deepfake Detection AI',
    categories: ['ai', 'fullstack'],
    outcome: 'Detects synthetic faces, tampered video frames, and cloned voices with Grad-CAM visual explainability.',
    tags: ['2026', 'FastAPI', 'PyTorch', 'Docker'],
    status: 'LIVE ON VERCEL',
    accent: '#F59E0B',
    secondary: '#FB7185',
    repoUrl: 'https://github.com/Chamansengar/Deepfake_detection_Web',
    liveUrl: 'https://deepfake-detection-web.vercel.app',
    pipeline: ['Media Ingest', 'MTCNN + Frame Sampler', 'PyTorch / Transformer', 'Grad-CAM & Wav2Vec2', 'Forensic Verdict'],
    highlights: [
      'Multi-modal forensic pipeline spanning images, video clips, and voice recordings.',
      'Containerized FastAPI inference with Docker paired with a live Vercel web interface.',
      'Includes reproducible Colab training and deployment workflows.'
    ],
    mockType: 'deepfake'
  },
  {
    id: 'convo',
    title: 'Convo — P2P Video Platform',
    categories: ['realtime', 'fullstack'],
    outcome: 'Enables encrypted peer-to-peer video calls, screen sharing, and local .webm recording without relay servers.',
    tags: ['2026', 'WebRTC', 'React', 'Node.js'],
    status: 'LIVE ON VERCEL',
    accent: '#06B6D4',
    secondary: '#818CF8',
    repoUrl: 'https://github.com/Chamansengar/Video-Conferencing-Application',
    liveUrl: 'https://convo-frontend-gules.vercel.app',
    pipeline: ['JWT / Guest Entry', 'Node Signaling', 'Direct WebRTC Mesh', 'AES Insertable Streams', 'Chat & .webm Capture'],
    highlights: [
      'Direct browser-to-browser WebRTC media streams for minimal latency.',
      'Optional passcode-based AES end-to-end encryption via WebRTC Insertable Streams.',
      'Persistent room chat, screen sharing, meeting scheduling, and MediaRecorder capture.'
    ],
    mockType: 'convo'
  },
  {
    id: 'collab-edit',
    title: 'CollabEdit — CRDT Workspace',
    categories: ['fullstack', 'realtime'],
    outcome: 'Synchronizes concurrent Markdown edits across multiple users with zero conflicts and full version rollback.',
    tags: ['2026', 'MERN', 'Socket.IO', 'Yjs CRDT'],
    status: 'OPEN SOURCE',
    accent: '#A855F7',
    secondary: '#34D399',
    repoUrl: 'https://github.com/Chamansengar/collab-edit',
    liveUrl: null,
    pipeline: ['Markdown Buffer', 'Yjs CRDT Vector', 'Socket.IO Sync', 'MongoDB Snapshots', 'Version Rollback'],
    highlights: [
      'Automatic CRDT convergence via Yjs prevents overwrite conflicts across concurrent editors.',
      'Live remote cursor and selection awareness with GitHub-Flavored Markdown split preview.',
      'Role-based access control (Owner, Admin, Editor, Viewer) with JWT refresh tokens.'
    ],
    mockType: 'collab'
  },
  {
    id: 'deepfake-engine',
    title: 'Spatial-Temporal Forensics Engine',
    categories: ['ai'],
    outcome: 'Scores video sequences and voice clones using InceptionResnetV1, Transformer/LSTM layers, and Mel-Spectrogram jitter.',
    tags: ['2026', 'PyTorch', 'Wav2Vec2', 'Gradio'],
    status: '★ 1 ON GITHUB',
    accent: '#F43F5E',
    secondary: '#FBBF24',
    repoUrl: 'https://github.com/Chamansengar/Deepfake-Ai-model-',
    liveUrl: null,
    pipeline: ['MTCNN Face Crop', 'InceptionResnetV1', 'LSTM / Transformer', '0-8kHz Mel & F0 Jitter', 'Gradio Risk Overlay'],
    highlights: [
      'Sequence-aware temporal video detection with optional Test-Time Augmentation (TTA).',
      'Audio deepfake detection combining Wav2Vec2 transformers with F0 pitch micro-jitter tracking.',
      'Interactive Gradio console with tunable risk thresholds and chunk windows.'
    ],
    mockType: 'engine'
  }
];

export const INITIATIVES = [
  {
    num: '01',
    title: 'AI Push-Up Counter & Pose Tracker',
    description: 'Real-time computer vision workout tracker calculating shoulder-elbow-wrist joint geometry via MediaPipe landmarks with unit-tested rep counting.',
    tags: ['2026', 'Python', 'OpenCV', 'MediaPipe'],
    url: 'https://github.com/Chamansengar/Push-up-counter-',
    color: '#10B981',
    thumbs: [
      { label: 'STAGE 01', title: 'Pose Landmarks' },
      { label: 'STAGE 02', title: 'Angle Hysteresis' },
      { label: 'STAGE 03', title: 'Verified Rep Log' }
    ]
  },
  {
    num: '02',
    title: 'Striver A2Z DSA Sheet in Java',
    description: 'Structured algorithmic implementations and complexity breakdowns covering arrays, recursion, trees, graphs, and dynamic programming.',
    tags: ['2026', 'Java', 'DSA', 'Algorithms'],
    url: 'https://github.com/Chamansengar/Striver-A2Z-DSA-Sheet-Solution-using-JAVA',
    color: '#F59E0B',
    thumbs: [
      { label: 'MODULE', title: 'Trees & Graphs' },
      { label: 'MODULE', title: 'Dynamic Prog.' },
      { label: 'FOCUS', title: 'O(N) / O(log N)' }
    ]
  },
  {
    num: '03',
    title: 'Frontend & Streamlit Micro-Utilities',
    description: 'Clean foundational browser builds including Working-calculator and rapid Streamlit data prototypes built for fast iteration.',
    tags: ['2026', 'HTML5', 'CSS3', 'JavaScript'],
    url: 'https://github.com/Chamansengar/Working-calculator',
    color: '#38BDF8',
    thumbs: [
      { label: 'DOM', title: 'Calculator UI' },
      { label: 'PYTHON', title: 'Streamlit Lab' },
      { label: 'GITHUB', title: '11 Public Repos' }
    ]
  }
];

export const VOICES = [
  {
    tag: 'MULTIMODAL AI · 2026',
    quote: 'Combines MTCNN face tracking, InceptionResnetV1 spatial features, Transformer/LSTM temporal modeling, and Wav2Vec2 acoustic forensics under one explainable interface.',
    initials: 'DF',
    name: 'Deepfake Detection AI',
    role: 'FastAPI · PyTorch · HuggingFace',
    color: '#F59E0B'
  },
  {
    tag: 'PEER-TO-PEER · 2026',
    quote: 'Delivers direct browser-to-browser video calls with optional AES Insertable Streams encryption, persistent room chat, screen sharing, and local .webm recording.',
    initials: 'CV',
    name: 'Convo Conferencing',
    role: 'WebRTC · React · Node.js',
    color: '#06B6D4'
  },
  {
    tag: 'DISTRIBUTED SYNC · 2026',
    quote: 'Resolves simultaneous multi-user edits conflict-free using Yjs CRDTs over Socket.IO, complete with live remote cursors, Markdown preview, and snapshot rollback.',
    initials: 'CE',
    name: 'CollabEdit Platform',
    role: 'MERN · Socket.IO · Yjs CRDT',
    color: '#A855F7'
  }
];
