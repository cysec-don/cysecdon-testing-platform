# CysecDon Testing Platform (CTP)

<p align="center">
  <img src="public/ctp-logo.png" alt="CysecDon Testing Platform Logo" width="200" />
</p>

<p align="center">
  <strong>The Most Comprehensive Cybersecurity Knowledge Validation & Skill-Development Platform</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.1-000000?style=flat-square&logo=nextdotjs" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Prisma-6-D2B8FF?style=flat-square&logo=prisma" alt="Prisma" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="License" />
</p>

---

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Platform Architecture](#platform-architecture)
- [The 7 Phases](#the-7-phases)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation Guide](#installation-guide)
  - [Step 1: Clone the Repository](#step-1-clone-the-repository)
  - [Step 2: Install Node.js](#step-2-install-nodejs)
  - [Step 3: Install Dependencies](#step-3-install-dependencies)
  - [Step 4: Configure Environment Variables](#step-4-configure-environment-variables)
  - [Step 5: Set Up the Database](#step-5-set-up-the-database)
  - [Step 6: Start the Development Server](#step-6-start-the-development-server)
  - [Step 7: Build for Production](#step-7-build-for-production)
- [Usage Guide](#usage-guide)
- [Challenge System](#challenge-system)
- [Gamification & Progression](#gamification--progression)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

**CysecDon Testing Platform (CTP)** is a full-featured, gamified cybersecurity training, assessment, and skill-development ecosystem. Designed for aspiring ethical hackers, penetration testers, and security professionals, CTP takes learners on a structured journey from foundational networking concepts through advanced red team operations — all within an immersive story-driven environment.

The platform features **1,000 progressive challenge levels** organized across **7 phases**, each building on the knowledge gained in the previous one. Every challenge presents realistic scenarios with simulated terminal output, packet captures, log files, HTTP requests, and email headers — mimicking the tools and data security professionals encounter daily.

At its core, CTP is built on the philosophy that cybersecurity mastery requires **not just technical skill**, but also **documentation discipline, critical reflection, and the ability to adapt when things go wrong**. This is embodied through the Curve Ball Engine, Documentation Requirements, and Reflection Journal systems.

---

## Key Features

### Challenge Engine
- **1,000 Levels** across 7 progressive phases with difficulty scaling from Beginner to Nightmare
- **Realistic Scenario Data** — Terminal output, PCAP excerpts, HTTP requests, email headers, log files, config files, source code, JSON, XML, and data tables
- **25+ Topic-Specific Templates** — OSI Model, IP Addressing, Ports, Protocols, DNS Lookup, Host, Dig, Ping, Fping, Nping, Hping3, Shodan, DNSRecon, Nmap, Wireshark, Nikto, Gobuster, Burp Suite, CyberChef, SQLMap, Searchsploit, Metasploit Framework, Social Engineering, SEToolkit, Full Red Team Operations
- **Simplified Answer Entry** — Users type only the answer value; the `CYSECDON{}` wrapper is auto-applied
- **Topic-Specific Format Hints** — Each challenge shows format examples tailored to its topic so users know exactly how to format their answer

### Story Mode
- **Apex Dynamics Corporation Narrative** — You are a penetration tester hired to assess the security of Apex Dynamics. As you progress, you uncover misconfigurations, vulnerabilities, insider threats, data leaks, phishing campaigns, compromised infrastructure, and advanced persistent threats
- **Dynamic Story Context** — Each level has unique story text that ties into the overarching narrative arc

### Curve Ball Engine
- **11 Unexpected Obstacles** that simulate real-world complications: ICMP Blocked, DNS Blocked, Nmap Blocked, WAF Enabled, Fake Flags, Honey Services, False Positives, Misleading PCAP, Corrupted Logs, Decoy Subdomains, Broken Exploit Path
- Curve balls activate on specific levels to keep learners on their toes and teach adaptability

### Progressive Hints & Hidden Clues
- **Multi-level Hint System** — Reveal hints one at a time to get just enough guidance without spoiling the answer
- **Hidden Clues** — Expandable accordion clues that provide deeper insight when you are stuck
- **AI Tutor** — A built-in chat assistant that guides without revealing answers, covering topics like networking, nmap, SQL injection, Metasploit, and weak areas

### Documentation & Reflection
- **Documentation Requirements** — Every challenge requires documenting commands used, findings, analysis, remediation, and lessons learned
- **Reflection Journal** — Five reflection questions per challenge encourage metacognitive learning: What did you learn? What was difficult? How did you solve it? What topics helped? What would you do differently?
- **Evidence Vault** — Store notes, commands, findings, screenshots, reports, PCAP files, and logs as evidence of your work

### Gamification & Progression
- **XP System** — Earn 10–250 XP per challenge based on difficulty
- **11 Ranks** — Progress from Recruit (0 XP) through Operator, Specialist, Analyst, and up to Elite Operator (100,000 XP)
- **8 Achievements** — Unlock milestones like First Blood, Network Warrior, Recon Expert, and CTP Elite Operator
- **6 Skill Categories** — Networking, Reconnaissance, Enumeration, Web Security, Exploitation, Social Engineering — each tracked with percentage progress
- **Streak Tracking** — Maintain daily streaks for consistent learning

### Portfolio & Career Development
- **Portfolio Builder** — Auto-generates professional writeups, CV bullet points, and social sharing templates (LinkedIn, X/Twitter)
- **Certificate Generator** — Generate certificates tied to achievement milestones with verification codes
- **Professional Summary** — Auto-crafted professional bio based on your completed challenges and skills

### Instructor Dashboard
- **Overview Statistics** — Total students, active today, average level, average XP
- **Skill Heatmap** — Visual representation of class-wide skill strengths and weaknesses
- **Student Progress Table** — Track individual student progress, levels, XP, and accuracy
- **Quick Actions** — Create challenges, review submissions, and set custom flags

### Leaderboard
- **Global, Cohort, and Country** tabs for competitive benchmarking
- **Simulated leaderboard** with 20 participants for demonstration

---

## Platform Architecture

```
┌──────────────────────────────────────────────────────────┐
│                    CTP Frontend (Next.js)                 │
│  ┌─────────┐ ┌──────────┐ ┌────────┐ ┌───────────────┐  │
│  │Dashboard│ │ Missions │ │Profile │ │ Achievements   │  │
│  └─────────┘ └──────────┘ └────────┘ └───────────────┘  │
│  ┌─────────┐ ┌──────────┐ ┌────────┐ ┌───────────────┐  │
│  │Leaderbd │ │ AI Tutor │ │ Vault  │ │  Portfolio    │  │
│  └─────────┘ └──────────┘ └────────┘ └───────────────┘  │
│  ┌──────────┐ ┌────────────────────────────────────┐     │
│  │Certs     │ │     Challenge Engine (1,000 levels) │     │
│  └──────────┘ └────────────────────────────────────┘     │
│  ┌──────────────────────────────────────────────────┐    │
│  │           Instructor Dashboard                    │    │
│  └──────────────────────────────────────────────────┘    │
├──────────────────────────────────────────────────────────┤
│                   State Management                        │
│         Zustand + localStorage (persistent)               │
├──────────────────────────────────────────────────────────┤
│                    Data Layer                              │
│    Challenge Templates │ Story Arcs │ Flag Validator       │
├──────────────────────────────────────────────────────────┤
│                  UI Components                             │
│       shadcn/ui │ Radix UI │ Tailwind CSS 4               │
├──────────────────────────────────────────────────────────┤
│               Database (Prisma + SQLite)                   │
│              (Schema ready, client-side by default)        │
└──────────────────────────────────────────────────────────┘
```

---

## The 7 Phases

| Phase | Name | Levels | Topics | Color |
|-------|------|--------|--------|-------|
| 1 | **Networking Fundamentals** | 1–100 | OSI Model, IP Addressing, Ports, Protocols | Emerald |
| 2 | **Reconnaissance** | 101–250 | DNS Lookup, Host, Dig, Ping, Fping, Nping, Hping3, Shodan, DNSRecon | Cyan |
| 3 | **Enumeration** | 251–450 | Nmap, Wireshark, Nikto, Gobuster, Burp Suite, CyberChef | Amber |
| 4 | **Web Application Security** | 451–650 | SQLMap, Searchsploit, Web Vulns, Authentication Bypass | Rose |
| 5 | **Exploitation** | 651–800 | Metasploit Framework, Exploit Development, Privilege Escalation | Orange |
| 6 | **Social Engineering** | 801–975 | Social Engineering, SEToolkit, Phishing, Client-Side Attacks | Purple |
| 7 | **Red Team Capstone** | 976–1000 | Full Red Team Operations, APT Simulation, Combined Skills | Red |

Each phase features:
- **Progressive difficulty**: Beginner → Intermediate → Advanced → Expert → Elite → Nightmare
- **Story continuity**: Levels build on the Apex Dynamics Corporation narrative
- **Prerequisite system**: Each level requires completion of the previous level
- **Curve ball challenges**: Every 7th or 13th level introduces an unexpected obstacle

---

## Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| **Next.js** | 16.1 | Full-stack React framework |
| **React** | 19.0 | UI component library |
| **TypeScript** | 5.x | Type-safe JavaScript |
| **Tailwind CSS** | 4.0 | Utility-first CSS framework |
| **shadcn/ui** | Latest | 50+ accessible UI components |
| **Radix UI** | Latest | Headless UI primitives |
| **Zustand** | Latest | State management with localStorage persistence |
| **Framer Motion** | 12.x | Page transitions and micro-animations |
| **Prisma** | 6.x | ORM for SQLite database |
| **Sonner** | 2.x | Toast notifications |
| **Lucide React** | 0.525 | Icon library |
| **Recharts** | 2.x | Data visualization charts |
| **React Hook Form** | 7.x | Form state management |
| **date-fns** | 4.x | Date utility functions |

---

## Project Structure

```
cysecdon-testing-platform/
├── public/
│   ├── ctp-logo.png              # Platform logo
│   ├── logo.svg                  # SVG logo variant
│   └── robots.txt                # SEO robots file
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── route.ts          # API route handler
│   │   ├── globals.css           # Global styles + dark theme
│   │   ├── layout.tsx            # Root layout with metadata
│   │   └── page.tsx              # Main SPA with all 11 views
│   ├── components/
│   │   └── ui/                   # 50+ shadcn/ui components
│   │       ├── accordion.tsx
│   │       ├── alert-dialog.tsx
│   │       ├── badge.tsx
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── dialog.tsx
│   │       ├── input.tsx
│   │       ├── tabs.tsx
│   │       ├── textarea.tsx
│   │       └── ... (40+ more)
│   ├── hooks/
│   │   ├── use-mobile.ts         # Mobile detection hook
│   │   └── use-toast.ts          # Toast notification hook
│   └── lib/
│       ├── data.ts               # Challenge templates, phases, achievements, ranks
│       ├── db.ts                 # Prisma database client
│       ├── store.ts              # Zustand state management
│       └── utils.ts              # Utility functions
├── prisma/
│   └── schema.prisma             # Database schema (SQLite)
├── .gitignore
├── components.json               # shadcn/ui configuration
├── next.config.ts                # Next.js configuration
├── package.json                  # Dependencies and scripts
├── postcss.config.mjs            # PostCSS configuration
├── tailwind.config.ts            # Tailwind CSS configuration
├── tsconfig.json                 # TypeScript configuration
└── README.md                     # This file
```

---

## Prerequisites

Before installing CTP, ensure your system meets the following requirements:

| Requirement | Minimum Version | Recommended |
|-------------|----------------|-------------|
| **Node.js** | 18.x LTS | 20.x LTS or newer |
| **npm** | 9.x | 10.x or newer |
| **Git** | 2.x | Latest |
| **RAM** | 4 GB | 8 GB+ |
| **Disk Space** | 2 GB | 5 GB+ |
| **Browser** | Chrome 90+, Firefox 88+, Edge 90+, Safari 14+ | Latest version |

**Operating System Support:**
- Windows 10/11 (with WSL2 recommended)
- macOS 12+ (Monterey or newer)
- Ubuntu 20.04+ / Debian 11+ / other Linux distributions

---

## Installation Guide

### Step 1: Clone the Repository

Open your terminal and clone the repository from GitHub:

```bash
# Clone the repository
git clone https://github.com/cysecdon/cysecdon-testing-platform.git

# Navigate into the project directory
cd cysecdon-testing-platform
```

If you prefer SSH:

```bash
git clone git@github.com:cysecdon/cysecdon-testing-platform.git
cd cysecdon-testing-platform
```

---

### Step 2: Install Node.js

CTP requires Node.js 18 or newer. Choose one of the following methods:

#### Option A: Using Node Version Manager (nvm) — Recommended

```bash
# Install nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash

# Reload your shell
source ~/.bashrc   # or source ~/.zshrc

# Install the latest LTS version of Node.js
nvm install --lts

# Use the installed version
nvm use --lts

# Verify installation
node --version    # Should show v20.x or newer
npm --version     # Should show 10.x or newer
```

#### Option B: Using the Official Installer

1. Visit [https://nodejs.org](https://nodejs.org)
2. Download the **LTS** installer for your operating system
3. Run the installer and follow the on-screen instructions
4. Restart your terminal
5. Verify: `node --version` and `npm --version`

#### Option C: Using apt (Ubuntu/Debian)

```bash
# Add the NodeSource repository
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -

# Install Node.js
sudo apt-get install -y nodejs

# Verify
node --version
npm --version
```

---

### Step 3: Install Dependencies

Install all project dependencies using npm:

```bash
npm install
```

This will install:
- **Next.js 16** and React 19
- **50+ shadcn/ui components** (built on Radix UI)
- **Zustand** for state management
- **Framer Motion** for animations
- **Prisma** for database access
- **All other dependencies** listed in `package.json`

> **Note:** Installation may take 1–3 minutes depending on your internet speed. If you encounter permission errors on Linux/macOS, do NOT use `sudo npm install` — instead, fix your npm permissions or use nvm.

**Troubleshooting:**

```bash
# If install fails, try clearing the cache
npm cache clean --force
rm -rf node_modules package-lock.json
npm install

# If you see peer dependency warnings, try
npm install --legacy-peer-deps
```

---

### Step 4: Configure Environment Variables

Create a `.env` file in the project root:

```bash
# Create the environment file
cp .env.example .env   # If an example file exists

# OR create it manually
touch .env
```

Add the following configuration:

```env
# Database URL (SQLite — default, no external DB needed)
DATABASE_URL="file:./dev.db"

# Next.js
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

> **Note:** The platform runs entirely client-side by default using Zustand + localStorage for persistence. The Prisma/SQLite database schema is defined and ready for server-side features, but the current version does not require a running database for normal operation.

---

### Step 5: Set Up the Database (Optional)

If you plan to use server-side features with Prisma:

```bash
# Generate the Prisma client
npx prisma generate

# Push the schema to create the SQLite database
npx prisma db push

# (Optional) Open Prisma Studio to view the database
npx prisma studio
```

> **Note:** The database setup is optional. The platform works fully with client-side state management (Zustand + localStorage). The Prisma schema is available for future server-side features like authentication, multi-user support, and persistent cloud storage.

---

### Step 6: Start the Development Server

Launch the development server:

```bash
npm run dev
```

You should see output similar to:

```
  ▲ Next.js 16.1.3
  - Local:        http://localhost:3000

 ✓ Ready in 2.5s
```

Open your browser and navigate to:

**http://localhost:3000**

The platform will load with the dark-themed dashboard showing the CysecDon Testing Platform logo, welcome banner, phase progress, and navigation sidebar.

**Verifying the Installation:**

1. You should see the **CysecDon Testing Platform (CTP)** sidebar with the logo and navigation
2. Click **Missions** to browse the 1,000 challenge levels
3. Click on **Level 1** to open your first challenge
4. You should see the Scenario, Your Mission, Data to Analyze, Hints, and Answer submission area
5. Type an answer and click **Submit Answer** to test the flag validation

---

### Step 7: Build for Production

When you are ready to deploy, create an optimized production build:

```bash
# Build the application
npm run build
```

This generates an optimized build in the `.next/` directory with:
- Static HTML pages
- Optimized JavaScript bundles
- Compressed CSS

To run the production build:

```bash
npm run start
```

The production server will start on **http://localhost:3000** with optimized performance.

**Deployment Options:**

| Platform | Command | Notes |
|----------|---------|-------|
| **Vercel** | `vercel deploy` | Recommended — zero-config deployment |
| **Docker** | See Dockerfile | Build a container image |
| **VPS/EC2** | `npm run build && npm run start` | Use PM2 for process management |
| **Netlify** | `netlify deploy` | Requires adapter configuration |

#### Deploying to Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# For production deployment
vercel --prod
```

#### Deploying with PM2 (VPS)

```bash
# Install PM2 globally
npm install -g pm2

# Build the application
npm run build

# Start with PM2
pm2 start npm --name "ctp" -- start

# Enable auto-restart on reboot
pm2 startup
pm2 save
```

---

## Usage Guide

### Getting Started

1. **Dashboard** — Your home base. View your rank, XP, phase progress, skill map, and continue your current mission
2. **Missions** — Browse all 1,000 levels. Filter by phase, difficulty, or search by keyword
3. **Challenge Flow** — Each challenge has 5 tabs:
   - **Overview** — Explanation, objectives, bonus objectives, curve ball warnings
   - **Story** — Apex Dynamics Corporation narrative context
   - **Challenge** — Scenario, question, data to analyze, hints, hidden clues, answer submission
   - **Documentation** — Record commands, findings, analysis, remediation, and lessons
   - **Reflection** — Answer 5 reflection questions for your learning journal

### Submitting Answers

1. Read the **Scenario** and **Your Mission** carefully
2. Analyze the **Data to Analyze** section (terminal output, logs, PCAP, etc.)
3. Use the **Hints** system if you get stuck — reveal one hint at a time
4. Type your answer in the input field (only the value inside `CYSECDON{}`)
5. The **Format Examples** box shows you exactly how to format your answer for the current topic
6. Press **Enter** or click **Submit Answer**
7. Correct answers earn XP and mark the level as complete

### Answer Format Examples

| Topic | Example Answer | Format |
|-------|---------------|--------|
| OSI Model | `layer3_network` | `layer{number}_{name}` |
| IP Addressing | `172.16.0.0` | IP address or CIDR |
| Ports | `mysql` or `port389` | Service name or port### |
| Protocols | `tcp` or `mx_record` | Protocol/record type |
| DNS Lookup | `mail1_apex_dynamics_com` | Underscores for dots |
| Nmap | `8.9p1` or `linux` | Version string or OS |
| Wireshark | `reverse_shell_http` | Attack type_protocol |
| SQLMap | `boolean_based_blind` | SQLi type name |
| Metasploit | `10.0.5.20` | IP address |
| Gobuster | `/backup` | Path starting with / |

---

## Challenge System

### Level Generation

The platform uses a procedural challenge generation engine:

1. **Template Selection** — Each of the 25+ topics has multiple challenge templates that rotate across levels
2. **Dynamic Data** — Templates use the level number to generate unique IPs, ports, timestamps, and values
3. **Difficulty Scaling** — Difficulty increases automatically based on level number:
   - Levels 1–50: Beginner
   - Levels 51–150: Intermediate
   - Levels 151–350: Advanced
   - Levels 351–600: Expert
   - Levels 601–850: Elite
   - Levels 851–1000: Nightmare

4. **Curve Ball Injection** — Every 7th or 13th level (above level 20) receives a random curve ball obstacle
5. **Story Context** — Each level gets unique narrative text from the phase-specific story arcs

### Flag Validation

Flags are validated client-side using case-insensitive comparison:

```
User Input: "layer3_network"
Full Flag:  CYSECDON{layer3_network}
Comparison: Input (inner value) === Flag (inner value) — case-insensitive
```

The system accepts answers with or without the `CYSECDON{}` wrapper for convenience.

---

## Gamification & Progression

### Rank System

| Rank | XP Required |
|------|-------------|
| Recruit | 0 |
| Private | 500 |
| Operative | 2,000 |
| Specialist | 5,000 |
| Analyst | 12,000 |
| Senior Analyst | 25,000 |
| Expert | 40,000 |
| Senior Expert | 60,000 |
| Master | 80,000 |
| Grandmaster | 100,000 |
| Elite Operator | 100,000+ |

### Achievement Unlocks

| Achievement | Requirement |
|-------------|-------------|
| First Blood | Complete Level 1 |
| Network Warrior | Complete Level 100 |
| Recon Expert | Complete Level 250 |
| Enumeration Master | Complete Level 450 |
| Web Security Specialist | Complete Level 650 |
| Exploitation Expert | Complete Level 800 |
| Social Engineering Analyst | Complete Level 975 |
| CTP Elite Operator | Complete Level 1000 |

---

## Contributing

We welcome contributions to the CysecDon Testing Platform! Here is how you can help:

### Reporting Issues

1. Check if the issue already exists in the [Issues](https://github.com/cysecdon/cysecdon-testing-platform/issues) tab
2. If not, create a new issue with:
   - Clear description of the problem
   - Steps to reproduce
   - Expected vs. actual behavior
   - Screenshots if applicable
   - Browser and OS information

### Submitting Changes

1. **Fork** the repository
2. Create a **feature branch**: `git checkout -b feature/your-feature-name`
3. Make your changes and **commit**: `git commit -m "Add: your feature description"`
4. **Push** to your fork: `git push origin feature/your-feature-name`
5. Open a **Pull Request** against the `main` branch

### Adding New Challenges

To add new challenge templates, edit `src/lib/data.ts`:

```typescript
// Add a new template under the appropriate topic in CHALLENGE_TEMPLATES
'Your Topic': [
  {
    scenario: (l) => `Scenario text for level ${l}...`,
    question: (l) => `Question for level ${l}...`,
    data: (l) => `Simulated output data...`,
    dataType: 'terminal',  // or 'http', 'email', 'log', 'pcap', etc.
    flag: (l) => `CYSECDON{your_flag_${l}}`,
  },
],
```

### Code Style

- TypeScript strict mode is enabled
- Use functional components with hooks
- Follow the existing file organization pattern
- Run `npm run lint` before submitting PRs

---

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

<p align="center">
  <strong>CysecDon Testing Platform (CTP)</strong><br />
  <em>Learn. Hack. Prove Your Skills.</em><br /><br />
  Built with Next.js, React, TypeScript, Tailwind CSS, and shadcn/ui
</p>
