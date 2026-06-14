# LearnVerse — Interactive Developer Roadmaps & Guides

LearnVerse is a premium, interactive roadmap visualizer and study track workspace designed to guide developers from foundational concepts to job-placement readiness. The application features a curated catalog of **53 specialized career paths**, a comprehensive library of **54 project blueprints**, technical comparative articles, and an enhanced personal roadmap builder.

---

## ✨ Features

### 1. 53 Interactive Career Roadmaps
Navigate detailed branching network trees across 6 major categories:
*   **Web Dev (16 paths)**: React, Vue, Angular, Next.js, Node, Go, Svelte, SolidJS, Web3 Frontend, and more.
*   **Mobile (6 paths)**: Android, iOS, React Native, Flutter, MAUI/Xamarin, Desktop Electron.
*   **Data & AI (10 paths)**: AI & ML, Data Science, NLP, Computer Vision, Data Engineering, Prompt Engineering, Deep Learning, DataOps, BI Analyst.
*   **Cloud & DevOps (6 paths)**: DevOps, Cloud Architect, SRE, Platform Engineering, Kubernetes Admin, Cloud Security.
*   **Cybersecurity (5 paths)**: Security Analyst, PenTester, DevSecOps, Malware Reverse Engineering, SOC L2 Analyst.
*   **Specialized (10 paths)**: Blockchain, Game Dev, QA Automation, Embedded, Product Manager, UI/UX Designer, IoT Engineer, Salesforce Developer, SAP ABAP, Shopify Developer.

Each career path spans **4 Placement Tiers (10 nodes)**:
1.  **Junior Foundations (Levels 0, 1)**: Core languages, version control pipelines, package management, and basic REST bindings.
2.  **Mid-Level Core (Levels 2, 3)**: Core frameworks, schemas, database engines, and automated test libraries.
3.  **Senior Scalability (Levels 4, 5)**: Security boundaries, user validations, SSL, and server containerized cloud deployments.
4.  **Placement Ready (Levels 6, 7)**: Data structures & algorithms, system design patterns, resume reviews, portfolios, and mock interview preparations.

---

### 2. Context-Aware Unified Search
A smart search input in the header adapts dynamically based on your current view:
*   **Roadmaps Tab**: Instantly filters the career path catalog matching titles, descriptions, languages, or domains.
*   **Project Ideas Tab**: Filters projects by stack, name, description, or requirements.
*   **Guides Tab**: Filters articles by category name, titles, summaries, or specific comparison points.

---

### 3. Project Blueprint Library (54 Projects)
A library of **54 distinct project ideas** categorized by difficulty (*Beginner (Junior)*, *Intermediate (Mid)*, *Advanced (Senior)*). Each blueprint contains:
*   Clear description and real-world project context.
*   User stories and detailed system requirements.
*   Specific stack recommendations (e.g. Next.js, Redis, Docker, Metamask, Mosquitto, etc.).

---

### 4. Guides & Technical Comparisons (7 Articles)
Comparative analysis layout explaining trade-offs in modern architectures:
*   *REST APIs vs GraphQL* (API Design)
*   *SQL (Relational) vs NoSQL (Document)* (Databases)
*   *Vite vs Webpack* (Build Tooling)
*   *Docker vs Virtual Machines* (DevOps & Infrastructure)
*   *Monoliths vs Microservices* (System Design)
*   *State Management: Redux vs Zustand* (Frontend Architecture)
*   *CI/CD: GitHub Actions vs Jenkins* (DevOps & CI/CD)

---

### 5. Personal Roadmap Builder Workspace
Create your own custom, personalized learning curriculum:
*   **Add Custom Steps**: Input title, category (Foundations, Tooling, etc.), description notes, and reference links.
*   **Checklist Milestones**: Add comma-separated subtopics that render as interactive checklists. Checking items updates your progress percentage in real-time.
*   **Flow Reordering**: Reorder steps inside your sequence using "Move Up" and "Move Down" triggers.
*   **Export & Import JSON**: Download your custom configuration file as JSON to backup your setup, or paste the JSON array to reconstruct your workspace on other devices.
*   **glowing Timeline Lines**: The steps connect via a vertical timeline line that lights up with an emerald glow as steps are completed.
*   **PDF Exports**: Download details of each individual step as a clean, professionally formatted PDF file (featuring branding, category tags, checklists, and documentation links).

---

## 🛠️ Technology Stack
*   **Core Framework**: [React.js](https://react.dev/) (v19)
*   **Build Utility**: [Vite](https://vite.dev/) (v8)
*   **Icons**: [Lucide React](https://lucide.dev/) (v1.18.0)
*   **PDF Generation**: [jsPDF](https://rawgit.com/MrRio/jsPDF/master/docs/index.html) (v2.5.2)
*   **Styling**: Pure CSS3 with modern CSS variables, glassmorphism, responsive grid layouts, and custom keyframe animation triggers.

---

## 🚀 Running Locally

### 1. Prerequisite
Ensure you have [Node.js](https://nodejs.org/) installed (v18+ recommended).

### 2. Setup Dependencies
From the project root folder (`f:\SE project IDLE`), run:
```bash
npm install
```

### 3. Run Development Server
Start the Vite local development server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser to interact with the platform.

### 4. Build for Production
Build optimized client-side bundles inside the `/dist` directory:
```bash
npm run build
```
Validate that compilation succeeds without bundle loading or typing errors.
