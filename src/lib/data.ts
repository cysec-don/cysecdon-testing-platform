export interface PhaseData {
  id: number;
  name: string;
  levelRange: [number, number];
  topics: string[];
  color: string;
  icon: string;
  description: string;
}

export interface ChallengeScenario {
  scenario: string;
  question: string;
  data: string;       // Simulated output, code, logs, table, etc.
  dataType: 'terminal' | 'pcap' | 'http' | 'code' | 'table' | 'email' | 'log' | 'config' | 'json' | 'xml';
  flag: string;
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
  challenge: ChallengeScenario;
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
  { id: 1, name: 'Networking Fundamentals', levelRange: [1, 100], topics: ['OSI Model', 'IP Addressing', 'Ports', 'Protocols', 'DNS Lookup', 'Host', 'Dig', 'Ping', 'Fping', 'Nping', 'Hping3'], color: '#10b981', icon: '🌐', description: 'Master the foundations of networking.' },
  { id: 2, name: 'Reconnaissance', levelRange: [101, 250], topics: ['Shodan', 'DNSRecon', 'DNSMap', 'Photon', 'CeWL', 'Cloudflared', 'TOR', 'Dark Web Intelligence', 'OPSEC'], color: '#06b6d4', icon: '🔍', description: 'Gather intelligence using OSINT and reconnaissance tools.' },
  { id: 3, name: 'Enumeration', levelRange: [251, 450], topics: ['Nmap', 'Wireshark', 'Nikto', 'Gobuster', 'Dirbuster', 'DIRB', 'FFUF'], color: '#f59e0b', icon: '📋', description: 'Enumerate targets using scanners and analyzers.' },
  { id: 4, name: 'Web Application Security', levelRange: [451, 650], topics: ['Burp Suite', 'CyberChef', 'SQLMap'], color: '#f43f5e', icon: '🛡️', description: 'Identify and exploit web vulnerabilities.' },
  { id: 5, name: 'Exploitation', levelRange: [651, 800], topics: ['Searchsploit', 'Metasploit Framework', 'Metasploitable 2', 'MSFVenom', 'Meterpreter'], color: '#f97316', icon: '⚡', description: 'Exploit vulnerabilities using professional frameworks.' },
  { id: 6, name: 'Social Engineering & Client-Side Attacks', levelRange: [801, 975], topics: ['Social Engineering', 'SEToolkit', 'BeEF', 'ShellPhish', 'Zphisher', 'Evilginx'], color: '#a855f7', icon: '🎭', description: 'Social engineering and client-side exploitation.' },
  { id: 7, name: 'Red Team Capstone', levelRange: [976, 1000], topics: ['Full Red Team Operations'], color: '#ef4444', icon: '🔴', description: 'Operation Black Eclipse — full-spectrum red team engagement.' },
];

export const ACHIEVEMENTS: AchievementData[] = [
  { id: 'network-explorer', name: 'Network Explorer', description: 'Completed all Networking Fundamentals challenges.', icon: '🌐', levelRequirement: 100, category: 'Networking', badgeColor: '#10b981' },
  { id: 'recon-specialist', name: 'Recon Specialist', description: 'Mastered reconnaissance techniques.', icon: '🔍', levelRequirement: 250, category: 'Recon', badgeColor: '#06b6d4' },
  { id: 'enumeration-expert', name: 'Enumeration Expert', description: 'Expert at enumerating targets.', icon: '📋', levelRequirement: 450, category: 'Enumeration', badgeColor: '#f59e0b' },
  { id: 'web-security-analyst', name: 'Web Security Analyst', description: 'Proficient in web application security.', icon: '🛡️', levelRequirement: 650, category: 'WebSec', badgeColor: '#f43f5e' },
  { id: 'exploitation-specialist', name: 'Exploitation Specialist', description: 'Skilled in exploitation techniques.', icon: '⚡', levelRequirement: 800, category: 'Exploitation', badgeColor: '#f97316' },
  { id: 'post-exploitation-operator', name: 'Post-Exploitation Operator', description: 'Capable in post-exploitation operations.', icon: '🎯', levelRequirement: 900, category: 'PostExploit', badgeColor: '#dc2626' },
  { id: 'social-engineering-analyst', name: 'Social Engineering Analyst', description: 'Aware of social engineering threats.', icon: '🎭', levelRequirement: 975, category: 'SocialEng', badgeColor: '#a855f7' },
  { id: 'cysecdon-elite-operator', name: 'CysecDon Elite Operator', description: 'Completed all 1000 levels.', icon: '🏆', levelRequirement: 1000, category: 'Elite', badgeColor: '#eab308' },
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
  Beginner: '#10b981', Intermediate: '#06b6d4', Advanced: '#f59e0b',
  Expert: '#f97316', Elite: '#f43f5e', Nightmare: '#ef4444',
};

export const SKILL_CATEGORIES = ['Networking', 'Reconnaissance', 'Enumeration', 'Web Security', 'Exploitation', 'Social Engineering'];

export const CURVE_BALL_TYPES = [
  { type: 'ICMP Blocked', description: 'ICMP traffic is blocked — ping and traceroute won\'t work.' },
  { type: 'DNS Blocked', description: 'DNS resolution is blocked. Use alternative resolution methods.' },
  { type: 'Nmap Blocked', description: 'Nmap is detected and blocked. Use alternative scanning tools.' },
  { type: 'WAF Enabled', description: 'A Web Application Firewall is blocking standard payloads.' },
  { type: 'Fake Flags', description: 'Some flags are decoys planted by the blue team.' },
  { type: 'Honey Services', description: 'Honeypot services are on the network — identify and avoid.' },
  { type: 'False Positives', description: 'Vulnerability scans return false positives. Verify manually.' },
  { type: 'Misleading PCAP', description: 'The packet capture contains injected misleading traffic.' },
  { type: 'Corrupted Logs', description: 'System logs have been tampered with. Cross-reference sources.' },
  { type: 'Decoy Subdomains', description: 'Many subdomains are decoys. Find the real targets.' },
  { type: 'Broken Exploit Path', description: 'The expected exploit path is broken. Find an alternative.' },
];

// ═══════════════════════════════════════════════════════════════════════
// CHALLENGE TEMPLATE ENGINE — Real solvable scenarios for every level
// ═══════════════════════════════════════════════════════════════════════

interface ChallengeTemplate {
  scenario: (lvl: number) => string;
  question: (lvl: number) => string;
  data: (lvl: number) => string;
  dataType: ChallengeScenario['dataType'];
  flag: (lvl: number) => string;
}

const CHALLENGE_TEMPLATES: Record<string, ChallengeTemplate[]> = {
  'OSI Model': [
    {
      scenario: (l) => `You are analyzing network traffic at Apex Dynamics. A packet capture shows data traveling from the application layer down through multiple layers before hitting the wire. You need to identify which OSI layer is responsible for a specific function observed in the capture.`,
      question: (l) => `In the captured traffic below, the data is being routed between different networks using logical addresses. Which OSI layer is responsible for this routing function?`,
      data: (l) => `$ tcpdump -i eth0 -nn
12:04:33.${l} IP 10.0.${l % 255}.5 > 192.168.1.${l % 254 + 1}: ICMP echo request, id ${l * 100}, seq 1, length 64
12:04:33.${l + 1} IP 192.168.1.${l % 254 + 1} > 10.0.${l % 255}.5: ICMP echo reply, id ${l * 100}, seq 1, length 64
12:04:34.${l} IP 10.0.${l % 255}.5.${33000 + l} > 8.8.8.8.53: ${l % 2 === 0 ? 'A' : 'AAAA'} query: apex-dynamics.com
12:04:34.${l + 1} IP 8.8.8.8.53 > 10.0.${l % 255}.5.${33000 + l}: ${l % 2 === 0 ? 'A' : 'AAAA'} response: 203.0.113.${l % 254 + 1}`,
      dataType: 'terminal',
      flag: (l) => `CYSECDON{layer3_network}`,
    },
    {
      scenario: (l) => `Apex Dynamics' email server is having issues. You intercept a raw email transmission and need to determine which OSI layer handles the reliable delivery of this email data between the sender and receiver.`,
      question: (l) => `Looking at this email transmission, which OSI layer ensures the reliable, error-checked delivery of this message from source to destination?`,
      data: (l) => `$ nc mail.apex-dynamics.com 25
220 mail.apex-dynamics.com ESMTP Postfix
EHLO pentest.apex-dynamics.com
250-mail.apex-dynamics.com
250-PIPELINING
250-SIZE 10240000
250-STARTTLS
250-AUTH PLAIN LOGIN
250 ENHANCEDSTATUSCODES
MAIL FROM: <it-admin@apex-dynamics.com>
250 2.1.0 Ok
RCPT TO: <ceo@apex-dynamics.com>
250 2.2.0 Ok
DATA
354 End data with <CR><LF>.<CR><LF>
Subject: Q${l} Report
From: it-admin@apex-dynamics.com

Server maintenance scheduled for subnet 10.0.${l % 255}.0/24.
.
250 2.0.0 Ok: queued as A${l}B${l}C${l}`,
      dataType: 'terminal',
      flag: (l) => `CYSECDON{layer4_transport}`,
    },
    {
      scenario: (l) => `During a network assessment, you observe traffic crossing from a wireless access point to an Ethernet switch. The frame format changes between the two media types.`,
      question: (l) => `When data moves from WiFi (802.11) to Ethernet (802.3) at the access point, which OSI layer translates between these different frame formats?`,
      data: (l) => `$ wireshark --display-filter "wlan || eth"
Frame ${l}: 274 bytes on wire
  802.11 Data Frame
    Receiver: 00:1A:2B:3C:4D:0${l % 10}
    Transmitter: 00:5E:6F:7A:8B:9${l % 10}
Frame ${l + 1}: 260 bytes on wire  
  Ethernet II Frame
    Src: 00:1A:2B:3C:4D:0${l % 10}
    Dst: AA:BB:CC:DD:EE:F${l % 10}`,
      dataType: 'terminal',
      flag: (l) => `CYSECDON{layer2_datalink}`,
    },
    {
      scenario: (l) => `You are reviewing Apex Dynamics' network architecture documentation. The diagram shows that HTTP traffic flows through a web server, and you need to identify the correct OSI layer where HTTP operates.`,
      question: (l) => `Based on this network service listing, at which OSI layer does the HTTPS service on port 443 operate?`,
      data: (l) => `$ netstat -tlnp
Proto Recv-Q Send-Q Local Address           State    PID/Program
tcp        0      0 0.0.0.0:22              LISTEN   ${l * 10}/sshd
tcp        0      0 0.0.0.0:53              LISTEN   ${l * 10 + 1}/named
tcp        0      0 0.0.0.0:443             LISTEN   ${l * 10 + 2}/nginx
tcp        0      0 0.0.0.0:3306            LISTEN   ${l * 10 + 3}/mysqld
udp        0      0 0.0.0.0:67              LISTEN   ${l * 10 + 4}/dhcpd
udp        0      0 0.0.0.0:161             LISTEN   ${l * 10 + 5}/snmpd`,
      dataType: 'terminal',
      flag: (l) => `CYSECDON{layer7_application}`,
    },
    {
      scenario: (l) => `You captured a frame on the wire at Apex Dynamics. The raw hex dump shows the physical transmission of bits. You need to identify the lowest OSI layer visible in this capture.`,
      question: (l) => `In this raw frame capture, what is the LOWEST OSI layer that is actively processing and encoding this data for transmission?`,
      data: (l) => `$ hexdump -C /dev/eth0 | head -5
00000${l % 10}0  ff ff ff ff ff ff 00 1a  2b 3c 4d 0${l % 10} 08 00 45 00  |........<.......|
00000${l % 10}1  00 3c 1c 46 40 00 40 06  b0 02 c0 a8 01 ${l % 254 + 1} c0  |.<.F@@@.........|
00000${l % 10}2  a8 01 ${l % 254} 00 50 ${33000 + l} 00 00  00 00 a0 02 ff ff  |.....P..........|
00000${l % 10}3  fe 34 00 00 02 04 05 b4  04 02 08 0a 02 ${l % 99}  |.4..............|`,
      dataType: 'terminal',
      flag: (l) => `CYSECDON{layer1_physical}`,
    },
  ],

  'IP Addressing': [
    {
      scenario: (l) => `You are mapping Apex Dynamics' network. A document lists the IP allocations for different departments. You need to determine the network class and calculate the broadcast address for a given subnet.`,
      question: (l) => `Given the IP address 172.16.${l % 255}.1${l % 10}/22, what is the network address (first address) of this subnet?`,
      data: (l) => `Apex Dynamics Network Allocation Sheet
==========================================
VLAN 10 - Management:    10.10.10.0/24
VLAN 20 - Engineering:   172.16.${l % 255}.0/22
VLAN 30 - Finance:       192.168.1.0/26
VLAN 40 - DMZ:           203.0.113.0/28
VLAN 50 - VPN:           10.200.${l % 255}.0/24

Current Host IPs on VLAN 20:
  172.16.${l % 255}.1${l % 10}  (Gateway)
  172.16.${l % 255}.12         (File Server)
  172.16.${l % 255 + 1}.50     (Print Server)
  172.16.${l % 255 + 2}.100    (Workstation)`,
      dataType: 'table',
      flag: (l) => {
        const third = l % 255;
        const fourth = 1 * (l % 10);
        // /22 means the third octet block = Math.floor(third / 4) * 4
        const netThird = Math.floor(third / 4) * 4;
        return `CYSECDON{172.16.${netThird}.0}`;
      },
    },
    {
      scenario: (l) => `A new server needs to be configured on the Apex Dynamics DMZ. You must determine the valid host range for the DMZ subnet shown in the network documentation.`,
      question: (l) => `For the DMZ network 203.0.113.${l % 16}/28, how many valid host addresses are available?`,
      data: (l) => `$ ip addr show dev eth1
3: eth1: <BROADCAST,MULTICAST,UP> mtu 1500
    inet 203.0.113.${l % 16}/28 brd 203.0.113.${(Math.floor((l % 16) / 16) * 16) + 15} scope global eth1
    inet6 fe80::a00:27ff:fe${l.toString(16).padStart(4, '0')}:1/64 scope link

$ ip route
default via 203.0.113.1 dev eth0
203.0.113.0/28 dev eth1 proto kernel scope link src 203.0.113.${l % 16}`,
      dataType: 'terminal',
      flag: (l) => `CYSECDON{14_hosts}`,
    },
    {
      scenario: (l) => `You found a misconfigured firewall rule at Apex Dynamics. The rule references an IP that doesn't belong to the specified network. You need to identify the correct CIDR notation for a given IP range.`,
      question: (l) => `What is the correct CIDR notation for the network that contains the IP 10.${l % 255}.0.0 with a subnet mask of 255.255.0.0?`,
      data: (l) => `$ cat /etc/firewall/rules.conf
# Apex Dynamics Firewall Rules - Last updated: 2024-01-${l % 28 + 1}
#
# INTERNAL NETWORKS
allow tcp 10.${l % 255}.0.0/16 -> 10.${l % 255}.0.1:80,443    # Web proxy
allow tcp 10.${l % 255}.0.0/16 -> 10.${l % 255}.0.2:25        # Mail relay
deny  any 10.${l % 255}.0.0/8 -> 0.0.0.0/0                   # Block direct internet
#
# DMZ
allow tcp 203.0.113.0/28 -> 10.${l % 255}.0.5:3306           # DB access
allow tcp 0.0.0.0/0 -> 203.0.113.2:443                       # Public HTTPS`,
      dataType: 'config',
      flag: (l) => `CYSECDON{10.${Math.floor((l % 255) / 256) * 256}.0.0/16}`,
    },
    {
      scenario: (l) => `You discovered an undocumented IP address responding on the Apex Dynamics network. You need to determine which subnet it belongs to based on the network configuration.`,
      question: (l) => `The IP 192.168.1.${l % 64 + 190} was found responding on the Finance VLAN (192.168.1.128/26). Is this a valid host IP on that subnet? Answer with "valid" or "invalid".`,
      data: (l) => `$ nmap -sn 192.168.1.0/24
Starting Nmap 7.94 ( https://nmap.org )
Nmap scan report for 192.168.1.1
Host is up (0.0010s latency).
Nmap scan report for 192.168.1.129
Host is up (0.00050s latency).
Nmap scan report for 192.168.1.${l % 64 + 190}
Host is up (0.00030s latency).  *** UNKNOWN DEVICE ***
Nmap scan report for 192.168.1.200
Host is up (0.00080s latency).
Nmap done: 256 IP addresses (4 hosts up)`,
      dataType: 'terminal',
      flag: (l) => `CYSECDON{valid}`,
    },
  ],

  'Ports': [
    {
      scenario: (l) => `You performed a port scan on an Apex Dynamics server and found several open ports. You need to identify which service typically runs on a specific port number.`,
      question: (l) => `Based on the scan results below, what well-known service is running on port ${l % 5 === 0 ? 3306 : l % 5 === 1 ? 5432 : l % 5 === 2 ? 6379 : l % 5 === 3 ? 27017 : 1433}?`,
      data: (l) => `$ nmap -sV 10.0.${l % 255}.10
Starting Nmap 7.94 ( https://nmap.org )
Nmap scan report for 10.0.${l % 255}.10
Host is up (0.0034s latency).

PORT      STATE  SERVICE       VERSION
22/tcp    open   ssh           OpenSSH 8.9
53/tcp    open   domain        BIND 9.18
80/tcp    open   http          Apache 2.4.54
443/tcp   open   https         nginx 1.24
3306/tcp  open   mysql         MySQL 8.0.32
5432/tcp  open   postgresql    PostgreSQL 15.2
6379/tcp  open   redis         Redis 7.0.8
27017/tcp open   mongodb       MongoDB 6.0.4
1433/tcp  open   ms-sql-s      Microsoft SQL Server 2022

Service detection performed.`,
      dataType: 'terminal',
      flag: (l) => {
        const answers: Record<number, string> = { 0: 'mysql', 1: 'postgresql', 2: 'redis', 3: 'mongodb', 4: 'mssql' };
        return `CYSECDON{${answers[l % 5]}}`;
      },
    },
    {
      scenario: (l) => `An Apex Dynamics firewall only allows traffic on specific ports. You need to determine which port number corresponds to a protocol you need to use for a specific assessment task.`,
      question: (l) => `You need to connect to the Apex Dynamics LDAP server for directory enumeration. What is the default TCP port for LDAP (not LDAPS)?`,
      data: (l) => `$ cat /etc/services | grep -E "ldap|ldaps|kerberos|dns|ntp"
ldap        389/tcp    # Lightweight Directory Access Protocol
ldaps       636/tcp    # LDAP over TLS/SSL
kerberos    88/tcp     # Kerberos
kerberos    88/udp     # Kerberos
dns         53/tcp     # Domain Name Server
dns         53/udp     # Domain Name Server
ntp         123/udp    # Network Time Protocol
snmp        161/udp    # Simple Network Management Protocol
snmptrap    162/udp    # SNMP Trap

$ nmap -p 88,389,636 10.0.${l % 255}.5
PORT    STATE SERVICE
88/tcp  open  kerberos
389/tcp open  ldap
636/tcp open  ldaps`,
      dataType: 'terminal',
      flag: (l) => `CYSECDON{port389}`,
    },
    {
      scenario: (l) => `You are reviewing Apex Dynamics' IDS alerts. The alert shows traffic on an unusual port that is actually a well-known service running on a non-standard port.`,
      question: (l) => `The IDS flagged traffic on port 8443. This is commonly used as an alternate port for which protocol?`,
      data: (l) => `[ALERT] Apex Dynamics IDS - Sensor ${l % 10}
==========================================
Timestamp: 2024-03-${l % 28 + 1} 14:${l % 60}:00
Source: 10.0.${l % 255}.100:${45000 + l}
Destination: 203.0.113.2:8443
Protocol: TCP
Flags: SYN, ACK
Rule: OUTBOUND-UNUSUAL-PORT
Severity: Medium
Recommendation: Investigate service on port 8443`,
      dataType: 'log',
      flag: (l) => `CYSECDON{https}`,
    },
  ],

  'Protocols': [
    {
      scenario: (l) => `You captured network traffic at Apex Dynamics and need to identify the protocol being used based on the TCP flags and behavior in the capture.`,
      question: (l) => `In the packet capture below, the communication pattern shows a three-way handshake followed by data transfer with sequence numbers and acknowledgments. Which transport protocol is being used?`,
      data: (l) => `$ tcpdump -i eth0 -nn -c 10
12:0${l % 6}:01 IP 10.0.${l % 255}.5.${40000 + l} > 10.0.${l % 255}.10.80: Flags [S], seq ${l * 1000}
12:0${l % 6}:01 IP 10.0.${l % 255}.10.80 > 10.0.${l % 255}.5.${40000 + l}: Flags [S.], seq ${l * 2000}, ack ${l * 1000 + 1}
12:0${l % 6}:01 IP 10.0.${l % 255}.5.${40000 + l} > 10.0.${l % 255}.10.80: Flags [.], ack ${l * 2000 + 1}
12:0${l % 6}:02 IP 10.0.${l % 255}.5.${40000 + l} > 10.0.${l % 255}.10.80: Flags [P.], seq ${l * 1000}:${l * 1000 + 256}, ack ${l * 2000 + 1}
12:0${l % 6}:02 IP 10.0.${l % 255}.10.80 > 10.0.${l % 255}.5.${40000 + l}: Flags [.], ack ${l * 1000 + 256}`,
      dataType: 'terminal',
      flag: (l) => `CYSECDON{tcp}`,
    },
    {
      scenario: (l) => `Apex Dynamics uses DNS for internal name resolution. You need to identify the DNS record type being queried based on the network capture.`,
      question: (l) => `In the DNS query below, the client is asking for the mail server for apex-dynamics.com. What type of DNS record is being requested?`,
      data: (l) => `$ tcpdump -i eth0 -nn port 53
14:${l % 60}:05 IP 10.0.${l % 255}.5.${33000 + l} > 8.8.8.8.53: ${l % 60}+ A? apex-dynamics.com. (34)
14:${l % 60}:05 IP 8.8.8.8.53 > 10.0.${l % 255}.5.${33000 + l}: ${l % 60} 2/0/0 A 203.0.113.${l % 254 + 1}, A 203.0.113.${l % 254 + 2}
14:${l % 60}:06 IP 10.0.${l % 255}.5.${33000 + l + 1} > 8.8.8.8.53: ${l % 60 + 1}+ MX? apex-dynamics.com. (34)
14:${l % 60}:06 IP 8.8.8.8.53 > 10.0.${l % 255}.5.${33000 + l + 1}: ${l % 60 + 1} 1/0/0 MX mail.apex-dynamics.com. 10`,
      dataType: 'terminal',
      flag: (l) => `CYSECDON{mx_record}`,
    },
    {
      scenario: (l) => `You are analyzing a DHCP exchange on Apex Dynamics' network. You need to identify which DHCP message type is being sent based on the packet contents.`,
      question: (l) => `In this DHCP exchange, the client has just received an IP offer and is now broadcasting a message to accept it. What is this DHCP message type called?`,
      data: (l) => `$ tcpdump -i eth0 -nn port 67 or port 68
DHCP-Message: Discover from 00:1A:2B:3C:4D:0${l % 10}
DHCP-Message: Offer from 10.0.${l % 255}.1 (IP: 10.0.${l % 255}.${l % 254 + 1})
DHCP-Message: Request from 00:1A:2B:3C:4D:0${l % 10} (IP: 10.0.${l % 255}.${l % 254 + 1})
DHCP-Message: ACK from 10.0.${l % 255}.1 (IP: 10.0.${l % 255}.${l % 254 + 1}, Lease: 86400s)`,
      dataType: 'terminal',
      flag: (l) => `CYSECDON{dhcp_request}`,
    },
  ],

  'DNS Lookup': [
    {
      scenario: (l) => `You are performing DNS reconnaissance on apex-dynamics.com. You run nslookup to discover the mail server for the domain.`,
      question: (l) => `Based on the DNS lookup results below, what is the hostname of the primary mail server for apex-dynamics.com?`,
      data: (l) => `$ nslookup -type=MX apex-dynamics.com
Server:  8.8.8.8
Address: 8.8.8.8#53

Non-authoritative answer:
apex-dynamics.com  mail exchanger = 10 mail1.apex-dynamics.com.
apex-dynamics.com  mail exchanger = 20 mail2.apex-dynamics.com.
apex-dynamics.com  mail exchanger = 30 backup-mail.apex-dynamics.com.

Authoritative answers can be found from:
apex-dynamics.com  nameserver = ns1.apex-dynamics.com.
apex-dynamics.com  nameserver = ns2.apex-dynamics.com.`,
      dataType: 'terminal',
      flag: (l) => `CYSECDON{mail1_apex_dynamics_com}`,
    },
    {
      scenario: (l) => `You need to find the IP address of the web server hosting apex-dynamics.com. You perform a DNS A record lookup.`,
      question: (l) => `What is the IPv4 address of the web server for www.apex-dynamics.com according to the DNS lookup below?`,
      data: (l) => `$ nslookup www.apex-dynamics.com
Server:  8.8.8.8
Address: 8.8.8.8#53

Non-authoritative answer:
Name:    www.apex-dynamics.com
Address: 203.0.113.${l % 254 + 1}
Name:    www.apex-dynamics.com
Address: 203.0.113.${l % 254 + 2}

$ nslookup -type=CNAME www.apex-dynamics.com
www.apex-dynamics.com  canonical name = apex-dynamics.com.`,
      dataType: 'terminal',
      flag: (l) => `CYSECDON{203.0.113.${l % 254 + 1}}`,
    },
  ],

  'Host': [
    {
      scenario: (l) => `You use the host command to enumerate DNS information about apex-dynamics.com and its subdomains.`,
      question: (l) => `Based on the host command output below, what type of DNS record reveals the IPv6 address of apex-dynamics.com?`,
      data: (l) => `$ host apex-dynamics.com
apex-dynamics.com has address 203.0.113.${l % 254 + 1}
apex-dynamics.com has IPv6 address 2001:db8::${l.toString(16).padStart(4, '0')}
apex-dynamics.com mail is handled by 10 mail.apex-dynamics.com.

$ host -t NS apex-dynamics.com
apex-dynamics.com name server ns1.apex-dynamics.com.
apex-dynamics.com name server ns2.apex-dynamics.com.

$ host -t TXT apex-dynamics.com
apex-dynamics.com descriptive text "v=spf1 include:_spf.google.com ~all"`,
      dataType: 'terminal',
      flag: (l) => `CYSECDON{aaaa_record}`,
    },
  ],

  'Dig': [
    {
      scenario: (l) => `You use dig to perform a DNS zone transfer attempt on apex-dynamics.com. The DNS server is misconfigured and allows the transfer.`,
      question: (l) => `How many subdomain records were revealed in this DNS zone transfer? Count only A records (not NS, MX, or SOA).`,
      data: (l) => `$ dig axfr apex-dynamics.com @ns1.apex-dynamics.com

; <<>> DiG 9.18.12 <<>> axfr apex-dynamics.com @ns1.apex-dynamics.com
apex-dynamics.com.  3600  IN  SOA  ns1.apex-dynamics.com. admin.apex-dynamics.com. 202403${l.toString().padStart(4, '0')} 3600 900 604800 86400
apex-dynamics.com.  3600  IN  NS   ns1.apex-dynamics.com.
apex-dynamics.com.  3600  IN  NS   ns2.apex-dynamics.com.
apex-dynamics.com.  3600  IN  MX   10 mail.apex-dynamics.com.
apex-dynamics.com.  3600  IN  A    203.0.113.10
www.apex-dynamics.com.  3600  IN  A    203.0.113.10
mail.apex-dynamics.com.  3600  IN  A    203.0.113.20
ns1.apex-dynamics.com.  3600  IN  A    203.0.113.2
ns2.apex-dynamics.com.  3600  IN  A    203.0.113.3
dev.apex-dynamics.com.  3600  IN  A    10.0.50.10
staging.apex-dynamics.com.  3600  IN  A    10.0.50.20
vpn.apex-dynamics.com.  3600  IN  A    203.0.113.50
api.apex-dynamics.com.  3600  IN  A    203.0.113.60
admin.apex-dynamics.com.  3600  IN  A    10.0.1.100
intranet.apex-dynamics.com.  3600  IN  A    10.0.1.200
gitlab.apex-dynamics.com.  3600  IN  A    10.0.1.50
jenkins.apex-dynamics.com.  3600  IN  A    10.0.1.60
apex-dynamics.com.  3600  IN  SOA  ns1.apex-dynamics.com. admin.apex-dynamics.com. 202403${l.toString().padStart(4, '0')} 3600 900 604800 86400`,
      dataType: 'terminal',
      flag: (l) => `CYSECDON{10_a_records}`,
    },
  ],

  'Ping': [
    {
      scenario: (l) => `You are testing network connectivity to various Apex Dynamics servers using ping. Some hosts respond, some don't, and the response times reveal important information about network topology.`,
      question: (l) => `Based on the ping results below, what is the average round-trip time (in ms) to the server 10.0.${l % 255}.10? Round to the nearest integer.`,
      data: (l) => `$ ping -c 4 10.0.${l % 255}.10
PING 10.0.${l % 255}.10 (10.0.${l % 255}.10) 56(84) bytes of data.
64 bytes from 10.0.${l % 255}.10: icmp_seq=1 ttl=64 time=${1 + (l % 5) * 0.3} ms
64 bytes from 10.0.${l % 255}.10: icmp_seq=2 ttl=64 time=${1.5 + (l % 5) * 0.3} ms
64 bytes from 10.0.${l % 255}.10: icmp_seq=3 ttl=64 time=${1.2 + (l % 5) * 0.3} ms
64 bytes from 10.0.${l % 255}.10: icmp_seq=4 ttl=64 time=${1.8 + (l % 5) * 0.3} ms

--- 10.0.${l % 255}.10 ping statistics ---
4 packets transmitted, 4 received, 0% packet loss, time ${3000 + l}
rtt min/avg/max/mdev = ${1 + (l % 5) * 0.3}/${1.5 + (l % 5) * 0.3}/${1.8 + (l % 5) * 0.3}/${0.3} ms`,
      dataType: 'terminal',
      flag: (l) => {
        const avg = Math.round(1.5 + (l % 5) * 0.3);
        return `CYSECDON{${avg}_ms}`;
      },
    },
  ],

  'Fping': [
    {
      scenario: (l) => `You use fping to quickly scan a subnet at Apex Dynamics to find live hosts.`,
      question: (l) => `Based on the fping scan below, how many hosts are alive in the 10.0.${l % 255}.0/24 subnet?`,
      data: (l) => `$ fping -a -g 10.0.${l % 255}.0/24 2>/dev/null
10.0.${l % 255}.1
10.0.${l % 255}.2
10.0.${l % 255}.10
10.0.${l % 255}.20
10.0.${l % 255}.50
10.0.${l % 255}.100
10.0.${l % 255}.200
10.0.${l % 255}.254`,
      dataType: 'terminal',
      flag: (l) => `CYSECDON{8_hosts_alive}`,
    },
  ],

  'Nping': [
    {
      scenario: (l) => `You use nping to probe Apex Dynamics' firewall to determine which protocols are allowed through.`,
      question: (l) => `Based on the nping results below, which TCP port is confirmed to be OPEN on the target?`,
      data: (l) => `$ nping --tcp -p 22,80,443,8443 10.0.${l % 255}.10
Starting Nping ( https://nmap.org/nping )
RCVD (0.0010s) TCP 10.0.${l % 255}.10:22 > 10.0.${l % 255}.5:${40000 + l} Flags: SA  ttl=64
RCVD (0.0015s) TCP 10.0.${l % 255}.10:80 > 10.0.${l % 255}.5:${40000 + l + 1} Flags: SA  ttl=64
RCVD (0.0020s) TCP 10.0.${l % 255}.10:443 > 10.0.${l % 255}.5:${40000 + l + 2} Flags: SA  ttl=64
RCVD (0.0030s) TCP 10.0.${l % 255}.10:8443 > 10.0.${l % 255}.5:${40000 + l + 3} Flags: RA  ttl=64

Max rtt: 3.000ms | Min rtt: 1.000ms | Avg rtt: 1.875ms
Raw packets sent: 4 | Rcvd: 4 | Lost: 0 (0.00%)`,
      dataType: 'terminal',
      flag: (l) => `CYSECDON{ports_22_80_443_open}`,
    },
  ],

  'Hping3': [
    {
      scenario: (l) => `You use hping3 to craft custom SYN packets to test Apex Dynamics' firewall rules. The results reveal which ports are filtered.`,
      question: (l) => `In this hping3 scan, which port shows signs of being FILTERED (no response at all)?`,
      data: (l) => `$ hping3 -S -p 22,80,443,3306,8080 10.0.${l % 255}.10
HPING 10.0.${l % 255}.10 (eth0 10.0.${l % 255}.10): S set, 40 headers + 0 data bytes
len=46 ip=10.0.${l % 255}.10 ttl=64 id=${l * 100} sport=22  flags=SA seq=0 win=5840
len=46 ip=10.0.${l % 255}.10 ttl=64 id=${l * 100 + 1} sport=80  flags=SA seq=1 win=5840
len=46 ip=10.0.${l % 255}.10 ttl=64 id=${l * 100 + 2} sport=443  flags=SA seq=2 win=5840
len=46 ip=10.0.${l % 255}.10 ttl=64 id=${l * 100 + 3} sport=3306 flags=RA seq=3 win=0
---no response--- seq=4 (port 8080)

--- 10.0.${l % 255}.10 hping statistic ---
4 packets transmitted, 4 packets received, 20% packet loss`,
      dataType: 'terminal',
      flag: (l) => `CYSECDON{port_8080_filtered}`,
    },
  ],

  'Shodan': [
    {
      scenario: (l) => `You query Shodan for information about Apex Dynamics' public-facing infrastructure. The results reveal surprising exposures.`,
      question: (l) => `Based on the Shodan results below, which service running on port 5900 should NOT be exposed to the internet?`,
      data: (l) => `Shodan Search Results for: org:"Apex Dynamics"
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

IP: 203.0.113.${l % 254 + 1}
  Port: 80    - Apache/2.4.54 (Ubuntu)
  Port: 443   - nginx/1.24.0
  Port: 22    - OpenSSH 8.9
  Port: 5900  - VNC (RealVNC 4.6.5)  ⚠️
  Hostnames: www.apex-dynamics.com

IP: 203.0.113.${l % 254 + 2}
  Port: 25    - Postfix smtpd
  Port: 53    - ISC BIND 9.18
  Port: 443   - Microsoft IIS/10.0
  Hostnames: mail.apex-dynamics.com`,
      dataType: 'terminal',
      flag: (l) => `CYSECDON{vnc_port_5900}`,
    },
  ],

  'DNSRecon': [
    {
      scenario: (l) => `You use DNSRecon to enumerate DNS records on apex-dynamics.com. The tool discovers a zone transfer vulnerability.`,
      question: (l) => `The DNSRecon output below reveals a subdomain pointing to an internal IP address (10.x.x.x). What is the hostname of that subdomain?`,
      data: (l) => `$ dnsrecon -d apex-dynamics.com -t axfr
[*] Testing Zone Transfer on apex-dynamics.com
[+] Zone Transfer Successful!
[*] apex-dynamics.com A 203.0.113.10
[*] www.apex-dynamics.com A 203.0.113.10
[*] mail.apex-dynamics.com A 203.0.113.20
[*] dev.apex-dynamics.com A 10.0.50.10
[*] staging.apex-dynamics.com A 10.0.50.20
[*] vpn.apex-dynamics.com A 203.0.113.50
[*] intranet.apex-dynamics.com A 10.0.1.200
[*] admin.apex-dynamics.com A 10.0.1.100`,
      dataType: 'terminal',
      flag: (l) => `CYSECDON{dev_apex_dynamics_com}`,
    },
  ],

  'Nmap': [
    {
      scenario: (l) => `You perform an Nmap scan against an Apex Dynamics server. The results reveal critical information about running services and their versions.`,
      question: (l) => `Based on the Nmap scan below, what version of OpenSSH is running on the target? Include only the version number.`,
      data: (l) => `$ nmap -sV -sC 10.0.${l % 255}.10
Starting Nmap 7.94 ( https://nmap.org )
Nmap scan report for 10.0.${l % 255}.10
Host is up (0.0034s latency).

PORT     STATE SERVICE  VERSION
22/tcp   open  ssh      OpenSSH 8.9p1 Ubuntu 3ubuntu0.6
80/tcp   open  http     Apache httpd 2.4.54 ((Ubuntu))
443/tcp  open  ssl/http nginx 1.24.0
3306/tcp open  mysql    MySQL 8.0.35
8080/tcp open  http     Jetty 11.0.13

Service Info: OS: Linux; CPE: cpe:/o:ubuntu:ubuntu:22.04`,
      dataType: 'terminal',
      flag: (l) => `CYSECDON{8.9p1}`,
    },
    {
      scenario: (l) => `You perform a stealth SYN scan on an Apex Dynamics server and need to determine the operating system based on the TTL and TCP window size.`,
      question: (l) => `Based on the TTL=64 and TCP window size shown below, what operating system family is this target most likely running?`,
      data: (l) => `$ nmap -O 10.0.${l % 255}.10
Starting Nmap 7.94
OS detection scan results:
TTL=64, Window=5840
TCP Sequence prediction: Difficulty=262 (Good luck!)
IP ID Sequence Generation: All zeros

OS CPE: cpe:/o:linux:ubuntu:22.04
OS details: Linux 5.x (99% confidence)
Network Distance: 1 hop`,
      dataType: 'terminal',
      flag: (l) => `CYSECDON{linux}`,
    },
  ],

  'Wireshark': [
    {
      scenario: (l) => `You captured network traffic on Apex Dynamics' internal network. The packet capture shows suspicious communication patterns.`,
      question: (l) => `In the PCAP excerpt below, what protocol is being used for the communication on port 4444?`,
      data: (l) => `Frame ${l}: 74 bytes on wire
  Ethernet II, Src: 00:1A:2B:3C:4D:0${l % 10}, Dst: 00:5E:6F:7A:8B:9${l % 10}
  Internet Protocol Version 4, Src: 10.0.${l % 255}.100, Dst: 10.0.${l % 255}.5
    Transmission Control Protocol, Src Port: ${44000 + l}, Dst Port: 4444
      Flags: [PSH, ACK], Seq: ${l * 100}, Ack: ${l * 200}
      Data (32 bytes)
        0000: 63 6d 64 3d 77 68 6f 61 6d 69 26 6f 75 74 70 75  cmd=whoami&outpu
        0010: 74 3d 74 72 75 65 26 74 6f 6b 65 6e 3d 61 62 63  t=true&token=abc`,
      dataType: 'pcap',
      flag: (l) => `CYSECDON{reverse_shell_http}`,
    },
  ],

  'Nikto': [
    {
      scenario: (l) => `You run Nikto against Apex Dynamics' web server to check for known vulnerabilities and misconfigurations.`,
      question: (l) => `Based on the Nikto scan below, which outdated server version is flagged as having known CVEs? Provide the version string.`,
      data: (l) => `$ nikto -h https://www.apex-dynamics.com
- Nikto v2.5.0
---------------------------------------------------------------------------
+ Target IP:          203.0.113.${l % 254 + 1}
+ Target Hostname:    www.apex-dynamics.com
+ Target Port:        443
+ Start Time:         2024-03-${l % 28 + 1} 10:00:00
---------------------------------------------------------------------------
+ Server: Apache/2.4.49
+ /: The anti-clickjacking X-Frame-Options header is not present.
+ /: The X-Content-Type-Options header is not set.
+ /: Apache/2.4.49 appears to be outdated (current is at least 2.4.58).
+ /server-status: Server status page found (403).
+ /admin/: Admin panel found (401).
+ OSVDB-3092: /phpmyadmin/: phpMyAdmin found — may allow DB access.
+ 7915 CVEs detected on server: Apache/2.4.49`,
      dataType: 'terminal',
      flag: (l) => `CYSECDON{apache_2.4.49}`,
    },
  ],

  'Gobuster': [
    {
      scenario: (l) => `You use Gobuster to discover hidden directories on Apex Dynamics' web application.`,
      question: (l) => `Based on the Gobuster output below, which discovered path returns a 200 status code and could contain sensitive files?`,
      data: (l) => `$ gobuster dir -u https://www.apex-dynamics.com -w /usr/share/wordlists/dirb/common.txt
===============================================================
Gobuster v3.6
===============================================================
Starting gobuster
===============================================================
/.git               (Status: 301) [Size: 315]
/admin              (Status: 401) [Size: 456]
/api                (Status: 200) [Size: 1204]
/backup             (Status: 200) [Size: 892]
/config             (Status: 403) [Size: 278]
/dashboard          (Status: 302) [Size: 0]
/debug              (Status: 200) [Size: 3456]
/uploads            (Status: 200) [Size: 1205]
Progress: 4614 / 4615 (99.98%)
===============================================================
Finished`,
      dataType: 'terminal',
      flag: (l) => `CYSECDON{/backup}`,
    },
  ],

  'Burp Suite': [
    {
      scenario: (l) => `You intercept an HTTP request using Burp Suite while testing the Apex Dynamics login page. The request reveals how authentication data is sent to the server.`,
      question: (l) => `In the intercepted HTTP request below, what parameter appears to be vulnerable to SQL injection based on the error messages you received earlier?`,
      data: (l) => `POST /login HTTP/1.1
Host: www.apex-dynamics.com
Content-Type: application/x-www-form-urlencoded
Content-Length: 68
Cookie: session=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.${btoa(JSON.stringify({user: `level${l}`, role: 'pentester'})).slice(0, 20)}

username=admin&password=test123&remember=on&redirect=/dashboard

---
Server Response (when username=admin' OR '1'='1):
HTTP/1.1 500 Internal Server Error
Content-Type: text/html
X-Powered-By: PHP/8.1.2

<b>Warning</b>:  pg_query(): Query failed: ERROR: unterminated quoted string at or near "1'1'"`,
      dataType: 'http',
      flag: (l) => `CYSECDON{username_sql_injection}`,
    },
  ],

  'CyberChef': [
    {
      scenario: (l) => `You found an encoded string in Apex Dynamics' web application source code. It appears to be a credential or token that needs to be decoded.`,
      question: (l) => `Decode the following Base64 string to reveal the hidden message. What is the decoded value?`,
      data: (l) => {
        const messages = ['flag_decoded_success', 'cyberchef_base64_win', 'decoded_hidden_value', 'apex_dynamics_secret', 'base64_decoded_flag'];
        const msg = messages[l % messages.length];
        const encoded = typeof btoa !== 'undefined' ? btoa(msg) : Buffer.from(msg).toString('base64');
        return `<!-- Found in page source: /js/app.min.js -->
// Encoded configuration value
const _config = {
  token: "${encoded}",
  env: "production",
  debug: false
};

// Hint: "When in doubt, bake it" — CyberChef
// Original encoding: Base64`;
      },
      dataType: 'code',
      flag: (l) => {
        const messages = ['flag_decoded_success', 'cyberchef_base64_win', 'decoded_hidden_value', 'apex_dynamics_secret', 'base64_decoded_flag'];
        return `CYSECDON{${messages[l % messages.length]}}`;
      },
    },
  ],

  'SQLMap': [
    {
      scenario: (l) => `You use SQLMap to test the login form of an Apex Dynamics web application. The tool identifies an SQL injection vulnerability.`,
      question: (l) => `Based on the SQLMap output below, what type of SQL injection was identified?`,
      data: (l) => `$ sqlmap -u "https://www.apex-dynamics.com/login" --data="username=admin&password=test" --batch
[*] starting @ 10:00:00
[10:00:05] [INFO] testing connection to the target URL
[10:00:10] [INFO] testing if the target URL is stable
[10:00:15] [INFO] target URL is stable
[10:00:20] [INFO] testing if POST parameter 'username' is dynamic
[10:00:25] [INFO] POST parameter 'username' appears to be dynamic
[10:00:30] [INFO] heuristic (basic) test shows that POST parameter 'username' might be injectable
[10:00:45] [INFO] testing for SQL injection on POST parameter 'username'
[10:01:00] [INFO] confirming SQL injection on POST parameter 'username'
[10:01:15] [INFO] POST parameter 'username' is vulnerable. Do you want to keep testing?
[10:01:30] [INFO] confirming that the injection point is 'username'
POST parameter 'username' is vulnerable. Type: boolean-based blind
Title: AND boolean-based blind - WHERE or HAVING clause
Payload: username=admin' AND 4523=4523-- -&password=test

[10:02:00] [INFO] the back-end DBMS is PostgreSQL
web server operating system: Linux Ubuntu
web application technology: PHP 8.1.2, nginx 1.24.0
back-end DBMS: PostgreSQL`,
      dataType: 'terminal',
      flag: (l) => `CYSECDON{boolean_based_blind}`,
    },
  ],

  'Searchsploit': [
    {
      scenario: (l) => `You identified services on an Apex Dynamics server and want to find public exploits for them using searchsploit.`,
      question: (l) => `Based on the searchsploit results below, what is the Exploit-DB ID for the ProFTPD 1.3.5 mod_copy vulnerability?`,
      data: (l) => `$ searchsploit proftpd 1.3.5
-------------------------------------------------------------------------------------------------
 Exploit Title                                    |  Path
-------------------------------------------------------------------------------------------------
 ProFTPD 1.3.5 - 'mod_copy' Remote Command Execu | linux/remote/36742.py
 ProFTPD 1.3.5 - File Copy                        | linux/remote/37315.py
-------------------------------------------------------------------------------------------------
Shellcodes: No Results

$ searchsploit -x 36742
Exploit: ProFTPD 1.3.5 - mod_copy Remote Command Execution
  URL: https://www.exploit-db.com/exploits/36742
  Path: /usr/share/exploitdb/exploits/linux/remote/36742.py`,
      dataType: 'terminal',
      flag: (l) => `CYSECDON{36742}`,
    },
  ],

  'Metasploit Framework': [
    {
      scenario: (l) => `You use Metasploit to exploit a vulnerability on an Apex Dynamics server. You need to configure the correct module and set the required options.`,
      question: (l) => `Based on the Metasploit session below, what is the RHOST (target IP) that was successfully exploited?`,
      data: (l) => `msf6 > search vsftpd 2.3.4

Matching Modules
================
  #  Name                                  Disclosure Date  Rank       Check
  0  exploit/unix/ftp/vsftpd_234_backdoor  2011-07-03       excellent  No

msf6 > use exploit/unix/ftp/vsftpd_234_backdoor
msf6 exploit(unix/ftp/vsftpd_234_backdoor) > set RHOSTS 10.0.${l % 255}.20
RHOSTS => 10.0.${l % 255}.20
msf6 exploit(unix/ftp/vsftpd_234_backdoor) > exploit

[*] 10.0.${l % 255}.20:21 - Banner: 220 vsFTPd 2.3.4
[*] 10.0.${l % 255}.20:21 - USER: 1
[+] 10.0.${l % 255}.20:21 - Backdoor service has been spawned
[+] 10.0.${l % 255}.20:6200 - UID: root

meterpreter > sysinfo
Computer    : apex-fileserver
OS          : Ubuntu 22.04 (Linux 5.15.0-91-generic)
Architecture: x86_64`,
      dataType: 'terminal',
      flag: (l) => `CYSECDON{10.0.${l % 255}.20}`,
    },
  ],

  'Social Engineering': [
    {
      scenario: (l) => `You received a suspicious email claiming to be from Apex Dynamics' IT department. You need to analyze it for signs of phishing.`,
      question: (l) => `Based on the email headers below, what is the REAL domain that sent this phishing email (not the spoofed "From" domain)?`,
      data: (l) => `From: IT Support <it-support@apex-dynamics.com>
To: All Staff <allstaff@apex-dynamics.com>
Subject: URGENT: Password Reset Required
Date: Thu, ${l % 28 + 1} Mar 2024 09:${l % 60}:00 +0100

X-Original-Sender: it-support@apex-dynamics.com
X-Sender-IP: 185.${l % 255}.220.${l % 254 + 1}
Received: from mail.evil-phish-${l % 100}.com ([185.${l % 255}.220.${l % 254 + 1}])
  by mx.apex-dynamics.com with ESMTPS id m${l}ABC123
  for <allstaff@apex-dynamics.com>
Received-SPF: fail (apex-dynamics.com: domain of apex-dynamics.com
  does not designate 185.${l % 255}.220.${l % 254 + 1} as permitted sender)

Body:
Dear Employee,
We have detected unusual activity on your account. Please click the link
below to reset your password immediately:
https://apex-dyn4mics-reset.evil-phish-${l % 100}.com/login
—
Apex Dynamics IT Department`,
      dataType: 'email',
      flag: (l) => `CYSECDON{evil_phish_${l % 100}_com}`,
    },
  ],

  'SEToolkit': [
    {
      scenario: (l) => `You use SET (Social Engineering Toolkit) to create a credential harvesting attack for an Apex Dynamics security assessment.`,
      question: (l) => `In the SET configuration below, which website template is being cloned for the credential harvest?`,
      data: (l) => `[-] Social Engineering Toolkit v8.0.3
[-] Selected Attack: Website Attack Vectors
[-] Selected Attack Vector: Credential Harvester Attack Method
[-] Selected Template: Site Cloner

SET> URL to clone: https://login.apex-dynamics.com

[-] Cloning site: https://login.apex-dynamics.com
[-] Apache web server is running on port 80
[-] Harvesting credentials on: http://10.0.${l % 255}.100/
[-] Waiting for credentials...

[+] Credentials received:
    Username: jsmith@apex-dynamics.com
    Password: Summer2024!
    IP: 10.0.${l % 255}.53
    Time: ${new Date().toISOString()}`,
      dataType: 'terminal',
      flag: (l) => `CYSECDON{login_apex_dynamics_com}`,
    },
  ],

  'Full Red Team Operations': [
    {
      scenario: (l) => `Operation Black Eclipse: You have been given full access to Apex Dynamics' compromised infrastructure. Network captures, DNS records, email archives, and server access have been provided. An advanced threat actor is already inside the network. You must discover the attack path, identify the compromised systems, and document the full timeline.`,
      question: (l) => `Based on the combined evidence below, which internal IP address appears to be the attacker's command-and-control (C2) pivot point inside the network?`,
      data: (l) => `═══ OPERATION BLACK ECLIPSE — EVIDENCE BRIEFING ═══

[1] DNS LOGS (last 7 days):
  10.0.${l % 255}.200 → api.darkcloud-c2.xyz (3,421 queries)
  10.0.${l % 255}.100 → login.microsoftonline.com (normal)
  10.0.${l % 255}.50  → updates.ubuntu.com (normal)
  10.0.${l % 255}.200 → cdn.darkcloud-c2.xyz (8,912 queries)

[2] FIREWALL LOGS (outbound anomalies):
  OUTBOUND TCP 10.0.${l % 255}.200:${44000 + l} → 185.${l % 255}.100.${l % 254 + 1}:443 (persistent connection)
  OUTBOUND TCP 10.0.${l % 255}.200:${44000 + l + 1} → 185.${l % 255}.100.${l % 254 + 1}:8443 (heartbeat every 60s)

[3] EMAIL ARCHIVE (phishing campaign):
  From: hr@apex-dynamics.com (SPOOFED)
  Received-From: 185.${l % 255}.100.${l % 254 + 1}
  Attachment: Q${l}_Salary_Review.exe (malware dropper)
  Victims: 12 employees opened attachment

[4] PCAP ANALYSIS:
  10.0.${l % 255}.200 is beaconing to external IP every 60 seconds
  10.0.${l % 255}.200 is scanning 10.0.${l % 255}.0/24 laterally
  Data exfiltration detected: 2.3 GB over 48 hours

[5] COMPROMISED CREDENTIALS:
  jsmith@apex-dynamics.com (Domain Admin)
  svc-backup@apex-dynamics.com (Service Account)`,
      dataType: 'log',
      flag: (l) => `CYSECDON{10.0.${l % 255}.200}`,
    },
  ],
};

// Fallback template for topics without specific templates
const GENERIC_TEMPLATES: ChallengeTemplate[] = [
  {
    scenario: (l) => `You are performing a security assessment on Apex Dynamics' infrastructure. During your analysis, you discover a configuration that needs to be examined for security weaknesses.`,
    question: (l) => `Analyze the output below and identify the specific security issue or value being asked about.`,
    data: (l) => `$ scan-target 10.0.${l % 255}.10
Target: 10.0.${l % 255}.10
Status: Active
Open Ports: 22, 80, 443
Service: Apache/2.4.54
SSL Certificate: CN=*.apex-dynamics.com
Expiry: 2025-01-${l % 28 + 1}
Vulnerabilities: ${l % 3 + 1} found
  - CVE-2024-${l * 1000}: Medium (CVSS 5.3)
  - CVE-2024-${l * 1000 + 1}: High (CVSS 7.8)  
  - CVE-2024-${l * 1000 + 2}: Low (CVSS 2.1)`,
    dataType: 'terminal',
    flag: (l) => `CYSECDON{cve_2024_${l * 1000 + 1}}`,
  },
];

function getTemplateForTopic(topic: string): ChallengeTemplate[] {
  return CHALLENGE_TEMPLATES[topic] || GENERIC_TEMPLATES;
}

// ═══════════════════════════════════════════════════════════════════════
// LEVEL GENERATION
// ═══════════════════════════════════════════════════════════════════════

function getDifficultyForLevel(level: number): 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert' | 'Elite' | 'Nightmare' {
  if (level <= 50) return 'Beginner';
  if (level <= 150) return 'Intermediate';
  if (level <= 350) return 'Advanced';
  if (level <= 600) return 'Expert';
  if (level <= 850) return 'Elite';
  return 'Nightmare';
}

function getXpReward(difficulty: string): number {
  const map: Record<string, number> = { Beginner: 10, Intermediate: 25, Advanced: 50, Expert: 100, Elite: 150, Nightmare: 250 };
  return map[difficulty] || 10;
}

function getTopicForLevel(level: number, phase: PhaseData): string {
  const topics = phase.topics;
  const range = phase.levelRange[1] - phase.levelRange[0] + 1;
  const levelInPhase = level - phase.levelRange[0];
  const topicIndex = Math.floor(levelInPhase / Math.ceil(range / topics.length));
  return topics[Math.min(topicIndex, topics.length - 1)];
}

const STORY_ARCS: Record<number, string[]> = {
  1: [
    'You arrive at Apex Dynamics Corporation for your first day as a penetration tester. The IT Director hands you a network diagram and says, "Before you can test anything, you need to understand how networks communicate." Your journey begins with the fundamentals.',
    'Apex Dynamics has a complex multi-site network. To navigate it effectively, you must understand IP addressing — how devices are identified and how subnets divide the network.',
    'Every service running on Apex Dynamics\' servers listens on specific ports. Understanding port numbers and their associated services is crucial for identifying potential attack surfaces.',
    'Network protocols govern how data moves through Apex Dynamics\' infrastructure. Understanding TCP, UDP, ICMP, and application-layer protocols helps you analyze traffic and identify anomalies.',
    'Your first real task: perform DNS lookups on apex-dynamics.com to discover subdomains and mail servers.',
    'Using the host command, you map Apex Dynamics\' domain infrastructure.',
    'The dig command gives you detailed DNS information. You query apex-dynamics.com and discover multiple subdomains.',
    'You ping various hosts to check connectivity and measure response times.',
    'Using fping, you scan entire subnets of Apex Dynamics to identify live hosts efficiently.',
    'Nping allows you to craft custom packets to probe Apex Dynamics\' firewall rules.',
    'With hping3, you perform advanced packet crafting to test Apex Dynamics\' IDS/IPS systems.',
  ],
  2: [
    'You begin external reconnaissance on Apex Dynamics. Using Shodan, you discover exposed services visible from the internet.',
    'DNSRecon reveals hidden DNS records and zone transfer vulnerabilities.',
    'DNSMap helps you brute-force subdomains on apex-dynamics.com.',
    'Photon crawls Apex Dynamics\' website, extracting URLs, emails, and hidden endpoints.',
    'CeWL generates custom wordlists from Apex Dynamics\' website content.',
    'Cloudflared reveals that Apex Dynamics uses Cloudflare — but some services bypass it.',
    'Using TOR, you perform anonymous reconnaissance on Apex Dynamics.',
    'You venture into the dark web to find leaked Apex Dynamics credentials and data.',
    'You practice OPSEC to ensure your reconnaissance activities aren\'t detected.',
  ],
  3: [
    'You launch Nmap scans against Apex Dynamics\' discovered hosts.',
    'Wireshark captures reveal suspicious traffic patterns on the network.',
    'Nikto scans Apex Dynamics\' web servers and finds vulnerabilities.',
    'Gobuster discovers hidden directories on Apex Dynamics\' web applications.',
    'Dirbuster finds even more hidden paths.',
    'DIRB reveals API endpoints that weren\'t documented.',
    'FFUF fuzzes Apex Dynamics\' web applications to find hidden parameters.',
  ],
  4: [
    'Burp Suite intercepts HTTP traffic between you and Apex Dynamics\' web apps.',
    'CyberChef helps you decode and encode data found during web testing.',
    'SQLMap automates SQL injection testing on Apex Dynamics\' login forms.',
  ],
  5: [
    'Searchsploit finds public exploits for services running on Apex Dynamics\' servers.',
    'The Metasploit Framework provides a systematic approach to exploitation.',
    'Metasploitable 2 serves as a practice target.',
    'MSFVenom generates custom payloads to bypass Apex Dynamics\' antivirus.',
    'Meterpreter sessions give you interactive access to compromised systems.',
  ],
  6: [
    'Social engineering assessment begins. You craft phishing emails targeting employees.',
    'SEToolkit automates social engineering attacks.',
    'BeEF hooks browsers through a crafted link.',
    'ShellPhish creates phishing pages for various services.',
    'Zphisher generates advanced phishing campaigns with URL masking.',
    'Evilginx performs adversary-in-the-middle attacks, bypassing MFA.',
  ],
  7: [
    'Operation Black Eclipse begins. You receive full access to Apex Dynamics\' compromised infrastructure. An advanced threat actor is already inside the network. Find them, document their activities, and help secure the organization.',
  ],
};

function getStoryForLevel(level: number, phase: number, topic: string): string {
  const arcs = STORY_ARCS[phase] || STORY_ARCS[1];
  const topics = PHASES.find(p => p.id === phase)?.topics || [];
  const topicIndex = topics.indexOf(topic);
  const baseStory = arcs[Math.min(topicIndex >= 0 ? topicIndex : 0, arcs.length - 1)];
  const levelInPhase = level - (PHASES.find(p => p.id === phase)?.levelRange[0] || 1);
  const variations = [
    baseStory,
    `Continuing your assessment, you focus on ${topic}. ${baseStory}`,
    `Deepening your investigation, you apply ${topic} techniques to uncover more about Apex Dynamics' infrastructure. ${baseStory}`,
    `The Apex Dynamics network reveals more secrets as you apply your ${topic} knowledge. ${baseStory}`,
  ];
  return variations[levelInPhase % variations.length];
}

export function generateLevels(): LevelData[] {
  const levels: LevelData[] = [];

  for (let i = 1; i <= 1000; i++) {
    const phase = PHASES.find(p => i >= p.levelRange[0] && i <= p.levelRange[1]) || PHASES[0];
    const difficulty = getDifficultyForLevel(i);
    const xpReward = getXpReward(difficulty);
    const topic = getTopicForLevel(i, phase);
    const story = getStoryForLevel(i, phase.id, topic);

    // Get challenge template for this topic
    const templates = getTemplateForTopic(topic);
    const template = templates[(i - 1) % templates.length];
    const challenge: ChallengeScenario = {
      scenario: template.scenario(i),
      question: template.question(i),
      data: template.data(i),
      dataType: template.dataType,
      flag: template.flag(i),
    };

    const shouldCurveBall = i > 20 && (i % 7 === 0 || i % 13 === 0);
    const curveBall = shouldCurveBall ? CURVE_BALL_TYPES[i % CURVE_BALL_TYPES.length] : null;

    levels.push({
      levelNumber: i,
      title: `${topic} — Level ${i - phase.levelRange[0] + 1}`,
      topic,
      phase: phase.id,
      difficulty,
      xpReward,
      explanation: `In this challenge, you will learn and apply ${topic} concepts within the context of ${phase.name}. This is a ${difficulty.toLowerCase()}-level challenge that builds on your previous knowledge and introduces new techniques for assessing Apex Dynamics Corporation's security posture. Analyze the provided data carefully and answer the question to capture the flag.`,
      objectives: [
        `Understand the core concepts of ${topic}`,
        `Analyze the provided data output to find the answer`,
        `Document your methodology and findings`,
        `Identify how ${topic} relates to the overall security assessment`,
      ],
      storyContext: story,
      challenge,
      hints: [
        `Review ${topic} documentation and common use cases before analyzing the data.`,
        `Look for specific keywords or patterns in the output that point to the answer.`,
        `Consider what previous topics you've learned that connect to ${topic}.`,
      ],
      hiddenClues: [
        `The answer is directly visible in the data — read it carefully.`,
        `Sometimes the question itself contains a hint about where to look.`,
      ],
      flag: challenge.flag,
      documentationReqs: 'Document all commands used, analysis of the provided data, your reasoning, remediation recommendations, and lessons learned.',
      reflectionQuestions: [
        'What did you learn from analyzing this data?',
        'What was the most difficult aspect of this challenge?',
        'How did you arrive at the answer?',
        'Which previous topics helped you here?',
        'What would you do differently next time?',
      ],
      bonusObjectives: [
        `Complete the challenge without using any hints`,
        `Explain an alternative way to find the same answer using a different tool`,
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

// Helper for base64 encoding in data templates
function btoa(str: string): string {
  if (typeof Buffer !== 'undefined') {
    return Buffer.from(str).toString('base64');
  }
  return window.btoa(str);
}
