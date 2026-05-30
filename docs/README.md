🎓 LEARNWAVE - NEXT-GEN ACADEMIC MANAGEMENT PLATFORM

LearnWave is a production-grade Learning Management System (LMS) specifically optimized for the VTU (Visvesvaraya Technological University) ecosystem. It bridges the gap between students, mentors, and administrators through a high-performance web platform featuring AI-driven tutoring, real-time analytics, and secure resource distribution.

---

🚀 CORE TECHNOLOGY STACK

FRONTEND AND FRAMEWORK
- Framework: Next.js 15.3.5 (App Router)
- Rationale: High-performance server-side rendering (SSR) and efficient routing via the App Router.
- Logic: TypeScript 5
- Rationale: End-to-end type safety for data structures and API responses.
- Styling: Tailwind CSS 4
- Rationale: Modern utility-first CSS with dynamic theming and glassmorphic UI patterns.
- Animations: Framer Motion 12
- Rationale: Production-ready motion library for fluid interface interactions.
- State Management: Zustand and TanStack Query v5
- Rationale: Efficient client-side state and server-state synchronization.

BACKEND AND INFRASTRUCTURE
- Database: PostgreSQL
- Rationale: Robust relational data storage for complex academic entities.
- ORM: Prisma 6
- Rationale: Next-generation ORM for type-safe database interactions and automated migrations.
- Authentication: NextAuth.js 4 / Custom JWT (jose)
- Rationale: Secure session management with multi-tier role-based access control.
- AI Integration: Google Gemini 2.0 Flash
- Rationale: Advanced generative AI for intelligent tutoring and automated content processing.
- Real-time: Socket.io
- Rationale: Bi-directional communication for instant updates and live collaborations.

---

🏗️ SYSTEM ARCHITECTURE AND FEATURES

AUTHENTICATION AND SECURITY
LearnWave implements a sophisticated security layer using JWT (JSON Web Tokens) and Next.js Middleware.
- Technique: Custom Middleware Authenticator
- Implementation: The platform uses the jose library to sign and verify tokens on every request. Middleware intercepts traffic before it reaches the App Router, decrypting roles (STUDENT, MENTOR, ADMIN) to authorize access to specific portal segments.
- Secure File Serving: Files are not served via public links. Instead, the /api/uploads route streams files directly from the filesystem only after validating the user's session, preventing unauthorized access to premium study materials.

RETRIEVAL-AUGMENTED GENERATION (RAG) PIPELINE
The AI tutor is not just a chatbot; it is a context-aware academic assistant.
- Implementation: When a PDF is uploaded by an admin, a background process (process-pdfs.ts) extracts text using pdf-parse.
- Technique: Semantic Chunking
- Documents are split into document_chunks with metadata (page numbers, token counts). When a student asks a doubt, a scoring algorithm matches the query against these chunks, injecting relevant textbook context into the Gemini system prompt.

REAL-TIME COMMUNICATION ENGINE
LearnWave uses a Standalone Node.js server to host both the Next.js app and a WebSocket layer.
- Implementation: server.ts initializes a custom HTTP server.
- Technique: Global Event Broadcasting
- The Socket server is exposed globally via global.io. This allows standard API routes (like a mentor approving a booking) to instantly broadcast event notifications to the student's dashboard without a page refresh.

---

🏢 PORTAL DEEP-DIVES

STUDENT PORTAL
- Dashboard: Real-time overview of upcoming sessions, recent uploads, and academic progress.
- Resource Hub: A dynamic system that organizes notes by Semester, Subject, and Module. Includes real-time "downloadCount" tracking and secure preview modes.
- AI Assistant: A voice-enabled Smart Tutor that provides personalized explanations based on official university materials.
- Results Analytics: Visual progress tracking using Recharts to plot SGPA/CGPA trends.
- Voice Navigation: Hands-free control using the Web Speech API to navigate the dashboard via voice commands.

MENTOR PORTAL
- Session Management: A granular availability system where mentors can set their timings and manage student bookings.
- Earnings Analytics: A dedicated dashboard for tracking revenue from mentorship sessions.
- Student Management: Direct communication tools and relationship tracking for assigned mentees.
- Resource Contribution: A specialized interface for mentors to upload and share study modules with the student body.

ADMIN PORTAL
- Analytics Command Center: Real-time platform statistics covering user growth, session health, and revenue metrics.
- Governance: Complete user lifecycle management (Search, Filter, Audit, Delete).
- Master Resource Control: Multi-criteria resource management system with automated PDF-to-AI processing.
- Announcement Engine: Centralized system for broadcasting VTU circulars and college-wide events with priority levels.

---

🚦 GETTING STARTED

PREREQUISITES
- Node.js 20.0 or higher
- PostgreSQL instance (local or hosted)
- Google Gemini API Key
- Valid SSL certificate (for voice features in production)

DETAILED SETUP STEPS

1. INSTALLATION
Clone the repository and install dependencies using the legacy-peer-deps flag to ensure compatibility with React 19 libraries.
npm install --legacy-peer-deps

2. DATABASE INITIALIZATION
Configure your connection string and use Prisma to sync the schema with your PostgreSQL instance.
npx prisma db push
npx prisma generate

3. PDF PROCESSING PIPELINE
To enable AI tutoring on uploaded resources, run the processing script.
npm run process-pdfs

4. START DEVELOPMENT SERVER
nodemon --exec "npx tsx server.ts" --watch server.ts
npm run dev

ENVIRONMENT CONFIGURATION ( .env.local )
Ensure all keys are correctly mapped for proper functionality:
DATABASE_URL="postgresql://user:pass@host:port/db"
NEXTAUTH_SECRET="your-secret-key"
GEMINI_API_KEY="your-google-ai-key"
JWT_SECRET="secured-token-secret"

---

� FUTURE ENHANCEMENTS AND ROADMAP

GAMIFICATION ENGINE
- Implementation of academic leaderboards, XP points for resource downloads, and achievement badges for module completions to drive student engagement.

ADVANCED AI PERSONALIZATION
- Transition from keyword-based RAG to Vector Embeddings using pgvector for more nuanced AI understanding and personalized learning path recommendations.

BUILT-IN VIDEO CONFERENCING
- Native integration of specialized study rooms with shared whiteboards and collaborative document editing for mentor-student sessions.

BLOCKCHAIN CERTIFICATE VERIFICATION
- Issuance of tamper-proof, blockchain-verified certificates for students who successfully complete mentor-led specialized workshops.

MOBILE ECOSYSTEM
- Development of a cross-platform React Native mobile application supporting offline resource access and push notifications for urgent VTU circulars.

PARENT AND SPONSOR DASHBOARD
- A dedicated restricted-access view for parents or sponsors to track academic progress and session attendance.

---

�🔐 DEFAULT ACCESS CREDENTIALS

ADMIN PORTAL
Email: admin@learnwave.com
Password: admin123

STUDENT PORTAL
Email: student@test.com
Password: student123

MENTOR PORTAL
Email: mentor@test.com
Password: mentor123

---

Built with excellence for the VTU Academic Community.
LearnWave - Ride the Wave of Knowledge.
