// Single source of truth for portfolio copy, architecture specs, and metadata.

const BASE = import.meta.env.BASE_URL;

export const profile = {
  name: "Partha Pratim Manna",
  firstName: "Partha",
  role: "FULL-STACK · AI SYSTEMS · CLOUD & INFRA",
  location: "Pune, India",
  email: "parthapm2018@gmail.com",
  resume: `${BASE}resume.pdf`,
  headlineStart: "Jack of all trades. Master of",
  headlineAccent: "Agentic Workflows.",
  subheadline:
    "I architect full-stack systems, cloud infrastructure, and AI pipelines. Give me 48 hours and a spec—I'll ramp on any stack and ship production code.",
  availability: "Available · Pune, IN",
  availabilityNote: "Full-stack, AI orchestration & cloud infra",
  contactHeadline: "Got a hard problem and a tight deadline?",
  contactAccent: "Give me two days.",
  socials: [
    { label: "GitHub", href: "https://github.com/itz-parth" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/partha-pratim-manna-786b4a282/",
    },
    { label: "LeetCode", href: "https://leetcode.com/u/parthapm2018/" },
    { label: "Download Resume", href: `${BASE}resume.pdf`, download: true },
  ],
};

export const navLinks = [
  { id: "workflow", index: "02", label: "Workflow", href: "#workflow" },
  { id: "projects", index: "03", label: "Projects", href: "#projects" },
  { id: "lab", index: "04", label: "3D & Stack", href: "#lab" },
  { id: "experience", index: "05", label: "Experience", href: "#experience" },
  { id: "contact", index: "06", label: "Contact", href: "#contact" },
];

export const sectionRail = [
  { id: "top", index: "01", label: "Hero", href: "#top" },
  ...navLinks,
];

export const heroStats = [
  { value: "Agentic-First", label: "Engineering Loop" },
  { value: "2 Live", label: "Production Systems" },
  { value: "LTIMindtree", label: "Cloud & Infra" },
  { value: "48h", label: "Stack Ramp-Up" },
];

export const agenticSteps = [
  {
    id: "spec",
    step: "01",
    title: "Spec",
    command: "spec.md -> contracts & invariants",
    detail:
      "Distill ambiguous requirements into explicit API schemas, state boundaries, and acceptance criteria before writing a line of code.",
    output: "Defined 4 REST contracts, Socket.IO room state machine, and RBAC matrix.",
  },
  {
    id: "routing",
    step: "02",
    title: "Multi-Model Routing",
    command: "route --architect=reasoning --edits=fast",
    detail:
      "Match high-reasoning models to architecture and edge-case planning, and low-latency models to isolated component implementation.",
    output: "Partitioned 6 non-overlapping file scopes; zero merge conflicts.",
  },
  {
    id: "execution",
    step: "03",
    title: "Terminal-First Execution",
    command: "exec --sandbox --verify=build,lint",
    detail:
      "Run autonomous edits, dev servers, and automated build/test checks directly in terminal loops with tight feedback.",
    output: "vite build + type/import checks green in 3.4s across all modules.",
  },
  {
    id: "review",
    step: "04",
    title: "Human Architectural Review",
    command: "git diff --audit-invariants",
    detail:
      "Inspect every diff for race conditions, cold-start latency, accessibility gaps, and failure recovery—never blindly accepting generated code.",
    output: "Added Render /health pre-warming and reduced-motion fallbacks.",
  },
  {
    id: "deployed",
    step: "05",
    title: "Deployed Build",
    command: "deploy --edge=vercel --api=render",
    detail:
      "Ship observable, production-ready builds with clean rollback paths and live telemetry.",
    output: "Production live with <20ms WebSocket sync and sub-second edge TTFB.",
  },
];

export const spotlightProjects = [
  {
    id: "aura",
    title: "Aura — Real-Time Social Listening Platform",
    metric: "18ms Socket.IO Sync · Role-Gated Rooms",
    description:
      "A synchronized media platform with a central lobby (Nexus) and isolated listening rooms for simultaneous YouTube playback, live chat, and collaborative queue management.",
    bullets: [
      "Bidirectional Socket.IO pipelines broadcast play, pause, seek, and queue updates to every listener with ~18ms sync.",
      "Host vs. Guest role-based access control enforces state mutation rules and consistent room governance.",
      "Hybrid FastAPI + Async SQLAlchemy backend for non-blocking database I/O, with a React and Tailwind CSS frontend.",
    ],
    tags: [
      "FastAPI",
      "Async SQLAlchemy",
      "React",
      "Tailwind CSS",
      "Socket.IO",
      "WebSockets",
    ],
    live: "https://aura-opal-pi.vercel.app/",
    github: "https://github.com/itz-parth/AURA",
    healthUrl: "https://aura-opal-pi.vercel.app/",
    architecture: {
      nodes: [
        { label: "React + Tailwind", role: "Vercel Edge Client" },
        { label: "Socket.IO Mesh", role: "18ms Event Bus" },
        { label: "FastAPI Async", role: "Room Governance" },
        { label: "SQLAlchemy", role: "Non-Blocking State" },
      ],
      tradeoffs: [
        "Authoritative Host timestamps prevent client clock drift during seek/pause broadcasts.",
        "Room-scoped Socket.IO namespaces isolate chat & queue bursts without global fan-out.",
      ],
    },
    caseStudy: {
      problem:
        "Synchronized watch/listen parties break down when clients drift by >300ms or when multiple guests issue conflicting seek/queue mutations concurrently.",
      architecture:
        "Split the control plane (FastAPI + Async SQLAlchemy REST for room creation, auth, and persistent queues) from the real-time data plane (Socket.IO rooms with authoritative host-timestamp heartbeats).",
      hardestBug:
        "YouTube IFrame player state events fire asymmetrically during buffering, causing infinite seek-echo loops between Host and Guests. Fixed with a debounced state-origin token and drift threshold (>450ms) before forcing a client seek.",
      redesignToday:
        "Add Redis Pub/Sub behind Socket.IO to horizontally scale rooms across multiple worker instances and persist playback snapshots in Redis.",
    },
  },
  {
    id: "resume",
    title: "RoastMyResume — AI Resume & ATS Analyzer",
    metric: "Multi-Format Parser · JD Keyword Scoring",
    description:
      "A full-stack AI resume evaluation platform that parses uploaded documents, computes ATS compatibility scores, and generates actionable section-by-section feedback.",
    bullets: [
      "Multi-format ingestion with pypdf and python-docx extracts, sanitizes, and normalizes varied resume layouts.",
      "Optional job-description matching uses structured LLM prompts to surface keyword gaps and role-specific fixes.",
      "RESTful FastAPI endpoints with schema validation, deployed on Render for public end-to-end use.",
    ],
    tags: [
      "Python",
      "FastAPI",
      "React",
      "pypdf",
      "python-docx",
      "LLM APIs",
      "Render",
    ],
    live: "https://roast-my-resume-chi.vercel.app/",
    github: "https://github.com/itz-parth/RoastMyResume",
    healthUrl: "https://roast-my-resume-chi.vercel.app/",
    architecture: {
      nodes: [
        { label: "React Uploader", role: "PDF / DOCX Drop" },
        { label: "FastAPI / Render", role: "Schema Validation" },
        { label: "pypdf & docx", role: "Layout Normalizer" },
        { label: "LLM Pipeline", role: "Structured JSON" },
      ],
      tradeoffs: [
        "Strict Pydantic output schemas eliminate malformed LLM responses before reaching the UI.",
        "In-memory stream parsing avoids disk writes and keeps PII ephemeral per request.",
      ],
    },
    caseStudy: {
      problem:
        "Two-column and table-heavy resumes scramble naive text extractors, causing LLMs to hallucinate missing sections and produce inconsistent ATS scores.",
      architecture:
        "Built a deterministic pre-processing pipeline using pypdf and python-docx that normalizes whitespace, strips control artifacts, and feeds structured sections into a schema-enforced LLM prompt.",
      hardestBug:
        "Cold-start latency on Render free tier combined with long LLM inference caused browser fetch timeouts. Mitigated with /health pre-warming on scroll and clear progressive status feedback.",
      redesignToday:
        "Stream section-by-section feedback over Server-Sent Events (SSE) so the ATS score and first critique appear within 1.5 seconds.",
    },
  },
];

export const secondaryProjects = [
  {
    label: "Final Year Lead · 5-Member Team",
    metric: "60fps Landmark Pipeline",
    title: "Driver Behavior Assessment System",
    description:
      "Real-time driver drowsiness and distraction monitoring using Python, OpenCV facial landmark detection, eye-aspect-ratio (EAR) thresholds, and Streamlit telemetry.",
    tags: ["Python", "OpenCV", "Computer Vision", "Streamlit"],
    github: "https://github.com/itz-parth",
  },
  {
    label: "Diversion State Hackathon · 2-Member Team",
    metric: "500+ Ingredients Indexed",
    title: "Skin Compatibility Analyzer",
    description:
      "ML-powered formulation analyzer evaluating 500+ cosmetic ingredients against user skin profiles using Scikit-learn classification and a FastAPI + React UI.",
    tags: ["React", "FastAPI", "Scikit-learn", "Python"],
    github: "https://github.com/itz-parth",
  },
  {
    label: "Local CV Pipeline · Zero Cloud Cost",
    metric: "1,200+ Photos Clustered",
    title: "Local Computer-Vision Photo Clustering",
    description:
      "Offline image deduplication and semantic clustering pipeline extracting visual embeddings locally and grouping 1,200+ high-res photos with sub-second similarity queries.",
    tags: ["Python", "OpenCV", "PyTorch", "Docker"],
    github: "https://github.com/itz-parth",
  },
];

export const experience = {
  company: "LTIMindtree",
  role: "Cloud and Infra Management Engineer",
  location: "Pune, India",
  period: "Aug 2026 – Present",
  activeTracks: "Active Tracks: AWS · Azure AZ-900 · ITIL v4",
  bullets: [
    "Supporting enterprise IT infrastructure operations and service delivery workflows within the Cloud & Infrastructure Management practice.",
    "Executing incident, problem, and change management workflows (ITIL v4) alongside AWS and Microsoft Azure cloud architecture tracks.",
  ],
};

export const education = {
  school: "Institute of Engineering and Management (IEM), Kolkata",
  degree: "Bachelor of Computer Applications (BCA)",
  period: "2023 – 2026",
  score: "8.6 / 10.0 CGPA",
};

export const stackGroups = [
  {
    title: "Agentic & AI Orchestration",
    items: [
      "Multi-Model Routing",
      "LLM APIs",
      "Python",
      "OpenCV",
      "Scikit-learn",
      "PyTorch",
    ],
  },
  {
    title: "Full-Stack Systems",
    items: [
      "FastAPI",
      "React",
      "Node.js",
      "Socket.IO",
      "WebSockets",
      "Async SQLAlchemy",
      "Tailwind CSS",
      "PostgreSQL",
    ],
  },
  {
    title: "Cloud & Infrastructure",
    items: ["AWS", "Azure", "Docker", "Linux", "Git", "Render", "REST APIs"],
  },
  {
    title: "3D & Creative Tech",
    items: ["WebGL / Canvas 3D", "Blender", "CSS 3D", "GLSL Shaders"],
  },
];
