export interface PhaseData {
  id: number;
  name: string;
  levelRange: [number, number];
  topics: string[];
  color: string;
  icon: string;
  description: string;
}

export interface LevelData {
  levelNumber: number;
  title: string;
  topic: string;
  phase: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert' | 'Elite' | 'Nightmare';
  xpReward: number;
  explanation: string;
  objectives: string[];
  storyContext: string;
  hints: string[];
  hiddenClues: string[];
  flag: string;
  documentationReqs: string;
  reflectionQuestions: string[];
  bonusObjectives: string[];
  curveBallType: string | null;
  curveBallDescription: string | null;
  prerequisiteLevel: number | null;
  completed?: boolean;
}

export interface AchievementData {
  id: string;
  name: string;
  description: string;
  icon: string;
  levelRequirement: number;
  category: string;
  badgeColor: string;
}

export interface StudentProfile {
  name: string;
  email: string;
  studentId: string;
  cohort: string;
  country: string;
  school: string;
  avatar: string;
  currentLevel: number;
  xp: number;
  rank: string;
  bio: string;
  role: string;
  totalChallengesCompleted: number;
  totalDocumentationSubmitted: number;
  totalReflectionsWritten: number;
  averageAccuracy: number;
  totalTimeSpent: number;
  streakDays: number;
  lastActiveDate: string;
  skills: Record<string, number>;
}

export interface SubmissionData {
  id: string;
  levelId: number;
  flagSubmitted: string;
  isCorrect: boolean;
  xpEarned: number;
  commandsUsed: string;
  findings: string;
  analysis: string;
  remediation: string;
  lessonsLearned: string;
  whatLearned: string;
  whatWasDifficult: string;
  howSolved: string;
  whichTopicsHelped: string;
  whatDifferently: string;
  bonusCompleted: boolean;
  bonusXpEarned: number;
  timeSpent: number;
  hintsUsed: number;
  status: string;
  createdAt: string;
}

export interface EvidenceData {
  id: string;
  levelId: number | null;
  type: string;
  title: string;
  content: string;
  fileName: string;
  createdAt: string;
}

export interface JournalEntryData {
  id: string;
  levelId: number | null;
  content: string;
  mood: string;
  createdAt: string;
}

export interface CertificateData {
  id: string;
  type: string;
  title: string;
  description: string;
  verificationCode: string;
  issuedAt: string;
}

export const PHASES: PhaseData[] = [
  {
    id: 1,
    name: 'Networking Fundamentals',
    levelRange: [1, 100],
    topics: ['OSI Model', 'IP Addressing', 'Ports', 'Protocols', 'DNS Lookup', 'Host', 'Dig', 'Ping', 'Fping', 'Nping', 'Hping3'],
    color: '#10b981',
    icon: '🌐',
    description: 'Master the foundations of networking — from OSI layers to advanced packet crafting tools.',
  },
  {
    id: 2,
    name: 'Reconnaissance',
    levelRange: [101, 250],
    topics: ['Shodan', 'DNSRecon', 'DNSMap', 'Photon', 'CeWL', 'Cloudflared', 'TOR', 'Dark Web Intelligence', 'OPSEC'],
    color: '#06b6d4',
    icon: '🔍',
    description: 'Learn to gather intelligence on targets using OSINT, DNS reconnaissance, and dark web research.',
  },
  {
    id: 3,
    name: 'Enumeration',
    levelRange: [251, 450],
    topics: ['Nmap', 'Wireshark', 'Nikto', 'Gobuster', 'Dirbuster', 'DIRB', 'FFUF'],
    color: '#f59e0b',
    icon: '📋',
    description: 'Enumerate targets deeply using network scanners, packet analyzers, and web discovery tools.',
  },
  {
    id: 4,
    name: 'Web Application Security',
    levelRange: [451, 650],
    topics: ['Burp Suite', 'CyberChef', 'SQLMap'],
    color: '#f43f5e',
    icon: '🛡️',
    description: 'Identify and exploit web vulnerabilities — SQL injection, XSS, authentication bypass, and more.',
  },
  {
    id: 5,
    name: 'Exploitation',
    levelRange: [651, 800],
    topics: ['Searchsploit', 'Metasploit Framework', 'Metasploitable 2', 'MSFVenom', 'Meterpreter'],
    color: '#f97316',
    icon: '⚡',
    description: 'Exploit vulnerabilities using professional tools and frameworks to gain system access.',
  },
  {
    id: 6,
    name: 'Social Engineering & Client-Side Attacks',
    levelRange: [801, 975],
    topics: ['Social Engineering', 'SEToolkit', 'BeEF', 'ShellPhish', 'Zphisher', 'Evilginx'],
    color: '#a855f7',
    icon: '🎭',
    description: 'Understand and execute social engineering attacks and client-side exploitation techniques.',
  },
  {
    id: 7,
    name: 'Red Team Capstone',
    levelRange: [976, 1000],
    topics: ['Full Red Team Operations'],
    color: '#ef4444',
    icon: '🔴',
    description: 'Operation Black Eclipse — combine every skill in a full-spectrum red team engagement.',
  },
];

export const ACHIEVEMENTS: AchievementData[] = [
  { id: 'network-explorer', name: 'Network Explorer', description: 'Completed all Networking Fundamentals challenges. You understand the OSI model, IP addressing, protocols, and packet analysis.', icon: '🌐', levelRequirement: 100, category: 'Networking', badgeColor: '#10b981' },
  { id: 'recon-specialist', name: 'Recon Specialist', description: 'Mastered reconnaissance techniques. You can gather intelligence using OSINT, DNS tools, and dark web research.', icon: '🔍', levelRequirement: 250, category: 'Recon', badgeColor: '#06b6d4' },
  { id: 'enumeration-expert', name: 'Enumeration Expert', description: 'Expert at enumerating targets. You can discover services, vulnerabilities, and hidden resources.', icon: '📋', levelRequirement: 450, category: 'Enumeration', badgeColor: '#f59e0b' },
  { id: 'web-security-analyst', name: 'Web Security Analyst', description: 'Proficient in web application security. You can identify and exploit web vulnerabilities.', icon: '🛡️', levelRequirement: 650, category: 'WebSec', badgeColor: '#f43f5e' },
  { id: 'exploitation-specialist', name: 'Exploitation Specialist', description: 'Skilled in exploitation techniques. You can use Metasploit, craft payloads, and maintain access.', icon: '⚡', levelRequirement: 800, category: 'Exploitation', badgeColor: '#f97316' },
  { id: 'post-exploitation-operator', name: 'Post-Exploitation Operator', description: 'Capable in post-exploitation operations. You understand persistence, lateral movement, and data exfiltration.', icon: '🎯', levelRequirement: 900, category: 'PostExploit', badgeColor: '#dc2626' },
  { id: 'social-engineering-analyst', name: 'Social Engineering Analyst', description: 'Aware of social engineering threats. You understand phishing, pretexting, and client-side attacks.', icon: '🎭', levelRequirement: 975, category: 'SocialEng', badgeColor: '#a855f7' },
  { id: 'cysecdon-elite-operator', name: 'CysecDon Elite Operator', description: 'The ultimate achievement. You have completed all 1000 levels and proven mastery across every cybersecurity domain.', icon: '🏆', levelRequirement: 1000, category: 'Elite', badgeColor: '#eab308' },
];

export const RANKS: { name: string; xpThreshold: number }[] = [
  { name: 'Recruit', xpThreshold: 0 },
  { name: 'Private', xpThreshold: 100 },
  { name: 'Corporal', xpThreshold: 500 },
  { name: 'Sergeant', xpThreshold: 1000 },
  { name: 'Lieutenant', xpThreshold: 2500 },
  { name: 'Captain', xpThreshold: 5000 },
  { name: 'Major', xpThreshold: 10000 },
  { name: 'Colonel', xpThreshold: 20000 },
  { name: 'General', xpThreshold: 40000 },
  { name: 'Commander', xpThreshold: 75000 },
  { name: 'Elite Operator', xpThreshold: 100000 },
];

export const DIFFICULTY_COLORS: Record<string, string> = {
  Beginner: '#10b981',
  Intermediate: '#06b6d4',
  Advanced: '#f59e0b',
  Expert: '#f97316',
  Elite: '#f43f5e',
  Nightmare: '#ef4444',
};

export const SKILL_CATEGORIES = [
  'Networking',
  'Reconnaissance',
  'Enumeration',
  'Web Security',
  'Exploitation',
  'Social Engineering',
];

export const CURVE_BALL_TYPES = [
  { type: 'ICMP Blocked', description: 'ICMP traffic is blocked — ping and traceroute won\'t work. Find alternative methods to discover hosts.' },
  { type: 'DNS Blocked', description: 'DNS resolution is blocked. You must find alternative ways to resolve hostnames.' },
  { type: 'Nmap Blocked', description: 'Nmap is detected and blocked by the target. Use alternative scanning tools.' },
  { type: 'WAF Enabled', description: 'A Web Application Firewall is active. Your standard payloads are being blocked.' },
  { type: 'Fake Flags', description: 'Some flags you find may be decoys planted by the blue team. Verify your findings.' },
  { type: 'Honey Services', description: 'Honeypot services are running on the network. Identify and avoid them.' },
  { type: 'False Positives', description: 'Some vulnerability scans return false positives. Verify each finding manually.' },
  { type: 'Misleading PCAP', description: 'The packet capture contains injected traffic designed to mislead your analysis.' },
  { type: 'Corrupted Logs', description: 'System logs have been tampered with. Cross-reference multiple sources.' },
  { type: 'Decoy Subdomains', description: 'Many subdomains exist as decoys. Identify the real targets.' },
  { type: 'Broken Exploit Path', description: 'The expected exploit path is broken. You must find an alternative route.' },
];

const STORY_ARCS: Record<number, string[]> = {
  1: [
    'You arrive at Apex Dynamics Corporation for your first day as a penetration tester. The IT Director hands you a network diagram and says, "Before you can test anything, you need to understand how networks communicate." Your journey begins with the OSI Model — the foundation of all networking knowledge.',
    'Apex Dynamics has a complex multi-site network. To navigate it effectively, you must understand IP addressing — how devices are identified and how subnets divide the network.',
    'Every service running on Apex Dynamics\' servers listens on specific ports. Understanding port numbers and their associated services is crucial for identifying potential attack surfaces.',
    'Network protocols govern how data moves through Apex Dynamics\' infrastructure. Understanding TCP, UDP, ICMP, and application-layer protocols will help you analyze traffic and identify anomalies.',
    'Your first real task: perform DNS lookups on apex-dynamics.com to discover subdomains and mail servers. The DNS records hold valuable intelligence about the company\'s infrastructure.',
    'Using the host command, you map Apex Dynamics\' domain infrastructure. Each DNS record type reveals different aspects of their network.',
    'The dig command gives you detailed DNS information. You query apex-dynamics.com and discover multiple subdomains pointing to different IP ranges.',
    'You ping various hosts to check connectivity and measure response times. Some hosts respond, some don\'t — and that tells you something important.',
    'Using fping, you scan entire subnets of Apex Dynamics to identify live hosts efficiently. The results reveal more hosts than the network diagram shows.',
    'Nping allows you to craft custom packets to probe Apex Dynamics\' firewall rules. You discover which protocols are allowed and which are blocked.',
    'With hping3, you perform advanced packet crafting to test Apex Dynamics\' IDS/IPS systems. Some packets get through; others trigger alerts.',
  ],
  2: [
    'You begin external reconnaissance on Apex Dynamics. Using Shodan, you discover exposed services, open ports, and potential vulnerabilities visible from the internet.',
    'DNSRecon reveals hidden DNS records and zone transfer vulnerabilities. Apex Dynamics\' DNS server is misconfigured — you can pull their entire DNS zone.',
    'DNSMap helps you brute-force subdomains on apex-dynamics.com. You discover dev, staging, and internal subdomains that shouldn\'t be publicly accessible.',
    'Photon crawls Apex Dynamics\' website, extracting URLs, emails, and hidden endpoints. The website reveals more than intended.',
    'CeWL generates custom wordlists from Apex Dynamics\' website content. These wordlists will be crucial for later password attacks.',
    'Cloudflared reveals that Apex Dynamics uses Cloudflare — but some services bypass it. You discover their true IP addresses.',
    'Using TOR, you perform anonymous reconnaissance on Apex Dynamics. Your anonymity lets you probe without triggering their IP-based alerts.',
    'You venture into the dark web to find leaked Apex Dynamics credentials and data. What you find is concerning.',
    'You practice OPSEC to ensure your reconnaissance activities aren\'t detected. Apex Dynamics has a capable SOC team watching for threats.',
  ],
  3: [
    'You launch Nmap scans against Apex Dynamics\' discovered hosts. The results reveal a vast attack surface with many running services.',
    'Wireshark captures reveal suspicious traffic patterns on Apex Dynamics\' network. Something is communicating on unusual ports.',
    'Nikto scans Apex Dynamics\' web servers and finds multiple vulnerabilities, including outdated software and misconfigurations.',
    'Gobuster discovers hidden directories on Apex Dynamics\' web applications. Some contain sensitive files and admin panels.',
    'Dirbuster finds even more hidden paths, including backup directories and configuration files left exposed.',
    'DIRB reveals API endpoints that weren\'t documented. Some return interesting data without authentication.',
    'FFUF fuzzes Apex Dynamics\' web applications to find hidden parameters and endpoints. Several respond with unusual behavior.',
  ],
  4: [
    'Burp Suite intercepts HTTP traffic between you and Apex Dynamics\' web apps. You discover session handling flaws and broken authentication.',
    'CyberChef helps you decode and encode data found during web testing. Base64, URL encoding, and custom encodings are everywhere.',
    'SQLMap automates SQL injection testing on Apex Dynamics\' login forms. One parameter is vulnerable — you can extract database contents.',
  ],
  5: [
    'Searchsploit finds public exploits for services running on Apex Dynamics\' servers. Several critical vulnerabilities have known exploit code.',
    'The Metasploit Framework provides a systematic approach to exploitation. You load modules targeting Apex Dynamics\' vulnerable services.',
    'Metasploitable 2 serves as a practice target. You hone your exploitation skills before attacking Apex Dynamics\' production systems.',
    'MSFVenom generates custom payloads tailored to bypass Apex Dynamics\' antivirus. Your payloads need to be undetectable.',
    'Meterpreter sessions give you interactive access to compromised Apex Dynamics systems. You can now explore from the inside.',
  ],
  6: [
    'Social engineering assessment begins. You craft phishing emails targeting Apex Dynamics employees using publicly available information.',
    'SEToolkit automates social engineering attacks. You create convincing credential harvesting pages cloned from Apex Dynamics\' login portal.',
    'BeEF hooks browsers through a crafted link. You demonstrate how client-side attacks can compromise entire workstations.',
    'ShellPhish creates phishing pages for various services. You test how many Apex Dynamics employees would fall for the attack.',
    'Zphisher generates advanced phishing campaigns with URL masking. The success rate of these attacks is alarming.',
    'Evilginx performs adversary-in-the-middle attacks, bypassing MFA. Apex Dynamics\' two-factor authentication isn\'t as secure as believed.',
  ],
  7: [
    'Operation Black Eclipse begins. You receive full access to Apex Dynamics\' compromised infrastructure. All evidence points to an advanced threat actor already inside the network. It\'s your job to find them, document their activities, and help secure the organization.',
  ],
};

function getDifficultyForLevel(level: number): 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert' | 'Elite' | 'Nightmare' {
  if (level <= 50) return 'Beginner';
  if (level <= 150) return 'Intermediate';
  if (level <= 350) return 'Advanced';
  if (level <= 600) return 'Expert';
  if (level <= 850) return 'Elite';
  return 'Nightmare';
}

function getXpReward(difficulty: string): number {
  switch (difficulty) {
    case 'Beginner': return 10;
    case 'Intermediate': return 25;
    case 'Advanced': return 50;
    case 'Expert': return 100;
    case 'Elite': return 150;
    case 'Nightmare': return 250;
    default: return 10;
  }
}

function getTopicForLevel(level: number, phase: PhaseData): string {
  const topics = phase.topics;
  const range = phase.levelRange[1] - phase.levelRange[0] + 1;
  const levelInPhase = level - phase.levelRange[0];
  const topicIndex = Math.floor(levelInPhase / Math.ceil(range / topics.length));
  return topics[Math.min(topicIndex, topics.length - 1)];
}

function getStoryForLevel(level: number, phase: number, topic: string): string {
  const arcs = STORY_ARCS[phase] || STORY_ARCS[1];
  const topics = PHASES.find(p => p.id === phase)?.topics || [];
  const topicIndex = topics.indexOf(topic);
  const baseStory = arcs[Math.min(topicIndex >= 0 ? topicIndex : 0, arcs.length - 1)];
  
  const variations = [
    baseStory,
    `Continuing your assessment of Apex Dynamics, you focus on ${topic}. ${baseStory}`,
    `Deepening your investigation, you apply ${topic} techniques to uncover more about Apex Dynamics' infrastructure.`,
    `The Apex Dynamics network reveals more secrets as you apply your ${topic} knowledge. ${baseStory}`,
    `Your persistence pays off — ${topic} analysis of Apex Dynamics yields critical intelligence for the assessment.`,
  ];
  
  const levelInPhase = level - (PHASES.find(p => p.id === phase)?.levelRange[0] || 1);
  return variations[levelInPhase % variations.length];
}

function generateFlag(level: number, topic: string): string {
  const topicSlug = topic.toLowerCase().replace(/[^a-z0-9]/g, '_');
  const suffixes = ['mastered', 'complete', 'discovered', 'unlocked', 'captured', 'found', 'decoded', 'cracked', 'revealed', 'obtained'];
  const suffix = suffixes[level % suffixes.length];
  const hash = level.toString(16).padStart(3, '0');
  return `CYSECDON{${topicSlug}_${suffix}_${hash}}`;
}

export function generateLevels(): LevelData[] {
  const levels: LevelData[] = [];
  
  for (let i = 1; i <= 1000; i++) {
    const phase = PHASES.find(p => i >= p.levelRange[0] && i <= p.levelRange[1]) || PHASES[0];
    const difficulty = getDifficultyForLevel(i);
    const xpReward = getXpReward(difficulty);
    const topic = getTopicForLevel(i, phase);
    const story = getStoryForLevel(i, phase.id, topic);
    const flag = generateFlag(i, topic);
    
    const shouldCurveBall = i > 20 && (i % 7 === 0 || i % 13 === 0);
    const curveBall = shouldCurveBall ? CURVE_BALL_TYPES[i % CURVE_BALL_TYPES.length] : null;
    
    levels.push({
      levelNumber: i,
      title: `${topic} — Level ${i - phase.levelRange[0] + 1}`,
      topic,
      phase: phase.id,
      difficulty,
      xpReward,
      explanation: `In this challenge, you will learn and apply ${topic} concepts within the context of ${phase.name}. This is a ${difficulty.toLowerCase()}-level challenge that builds on your previous knowledge and introduces new techniques for assessing Apex Dynamics Corporation's security posture.`,
      objectives: [
        `Understand the core concepts of ${topic}`,
        `Apply ${topic} techniques in a practical scenario`,
        `Document your methodology and findings`,
        `Identify how ${topic} relates to the overall security assessment`,
      ],
      storyContext: story,
      hints: [
        `Review the ${topic} documentation and common use cases.`,
        `Think about how ${topic} fits into the kill chain.`,
        `Consider what previous topics you've learned that connect to ${topic}.`,
      ],
      hiddenClues: [
        `Check the network diagram for clues about ${topic} usage.`,
        `The flag format follows the CYSECDON pattern with the topic name.`,
      ],
      flag,
      documentationReqs: 'Document all commands used, screenshots of output, analysis of results, remediation recommendations, and lessons learned.',
      reflectionQuestions: [
        'What did you learn from this challenge?',
        'What was the most difficult aspect?',
        'How did you solve the challenge?',
        'Which previous topics helped you here?',
        'What would you do differently next time?',
      ],
      bonusObjectives: [
        `Complete the challenge without using any hints`,
        `Find an alternative method using a different tool`,
      ],
      curveBallType: curveBall?.type || null,
      curveBallDescription: curveBall?.description || null,
      prerequisiteLevel: i > 1 ? i - 1 : null,
      completed: false,
    });
  }
  
  return levels;
}

export function getRankForXP(xp: number): string {
  let rank = 'Recruit';
  for (const r of RANKS) {
    if (xp >= r.xpThreshold) rank = r.name;
  }
  return rank;
}

export function getNextRank(xp: number): { name: string; xpNeeded: number } | null {
  for (const r of RANKS) {
    if (xp < r.xpThreshold) {
      return { name: r.name, xpNeeded: r.xpThreshold - xp };
    }
  }
  return null;
}

export function getPhaseProgress(phaseId: number, completedLevels: Set<number>): number {
  const phase = PHASES.find(p => p.id === phaseId);
  if (!phase) return 0;
  const total = phase.levelRange[1] - phase.levelRange[0] + 1;
  let completed = 0;
  for (let i = phase.levelRange[0]; i <= phase.levelRange[1]; i++) {
    if (completedLevels.has(i)) completed++;
  }
  return Math.round((completed / total) * 100);
}
