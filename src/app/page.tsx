'use client';

import React, { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield, Terminal, Target, Trophy, BookOpen, ChevronRight, ChevronLeft,
  Search, Lock, Unlock, Star, Zap, Award, Brain, FolderOpen, Users,
  BarChart3, FileText, Share2, Certificate, Settings, Home as HomeIcon, Flag,
  AlertTriangle, Eye, EyeOff, Clock, TrendingUp, Activity, Globe,
  Layers, Wifi, Map, Server, Bug, Swords, MessageSquare, Sparkles,
  ChevronDown, X, Check, ArrowRight, ArrowUp, Hash, Info,
  Lightbulb, FileCode, ClipboardList, Play, Pause, RotateCcw,
  Send, ExternalLink, Download, Copy, ThumbsUp, Heart, Flame,
  Monitor, Radio, KeyRound, GraduationCap, Briefcase
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Slider } from '@/components/ui/slider';
import { useAppStore } from '@/lib/store';
import {
  PHASES, ACHIEVEMENTS, RANKS, DIFFICULTY_COLORS, SKILL_CATEGORIES,
  getRankForXP, getNextRank, getPhaseProgress,
  type LevelData, type AchievementData, type PhaseData,
} from '@/lib/data';
import { toast } from 'sonner';

// ─── Answer Format Examples per Topic ─────────────────────────────────
const ANSWER_FORMAT_EXAMPLES: Record<string, { example: string; hint: string }> = {
  'OSI Model': { example: 'layer3_network', hint: 'Use format: layer{number}_{name}' },
  'IP Addressing': { example: '172.16.0.0', hint: 'Use IP addresses, CIDR, or counts like 14_hosts' },
  'Ports': { example: 'mysql', hint: 'Use the service name or port### format' },
  'Protocols': { example: 'tcp', hint: 'Use the protocol or record type name' },
  'DNS Lookup': { example: 'mail1_apex_dynamics_com', hint: 'Use underscores for dots in hostnames' },
  'Host': { example: 'aaaa_record', hint: 'Use the DNS record type name' },
  'Dig': { example: '10_a_records', hint: 'Use count_type format' },
  'Ping': { example: '2_ms', hint: 'Use number_ms for round-trip time' },
  'Fping': { example: '8_hosts_alive', hint: 'Use count_hosts_alive format' },
  'Nping': { example: 'ports_22_80_443_open', hint: 'Use ports_##_##_##_open format' },
  'Hping3': { example: 'port_8080_filtered', hint: 'Use port_####_filtered/open format' },
  'Shodan': { example: 'vnc_port_5900', hint: 'Use service_port_#### format' },
  'DNSRecon': { example: 'dev_apex_dynamics_com', hint: 'Use underscores for dots in hostnames' },
  'Nmap': { example: '8.9p1', hint: 'Use the exact version string or OS name' },
  'Wireshark': { example: 'reverse_shell_http', hint: 'Describe the attack type_protocol' },
  'Nikto': { example: 'apache_2.4.49', hint: 'Use service_version format' },
  'Gobuster': { example: '/backup', hint: 'Use the path starting with /' },
  'Burp Suite': { example: 'username_sql_injection', hint: 'Use parameter_vuln_type format' },
  'CyberChef': { example: 'flag_decoded_success', hint: 'Use the decoded value directly' },
  'SQLMap': { example: 'boolean_based_blind', hint: 'Use the SQLi type name' },
  'Searchsploit': { example: '36742', hint: 'Use the Exploit-DB ID number' },
  'Metasploit Framework': { example: '10.0.5.20', hint: 'Use the IP address value' },
  'Social Engineering': { example: 'evil_phish_42_com', hint: 'Use underscores for dots in domain' },
  'SEToolkit': { example: 'login_apex_dynamics_com', hint: 'Use underscores for dots in cloned URL' },
  'Full Red Team Operations': { example: '10.0.5.200', hint: 'Use the IP address of the target' },
};

function getFormatExample(topic: string): { example: string; hint: string } {
  return ANSWER_FORMAT_EXAMPLES[topic] || { example: 'your_answer', hint: 'Type your answer using lowercase and underscores' };
}

// ─── Navigation Items ────────────────────────────────────────────────
const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: HomeIcon },
  { id: 'missions', label: 'Missions', icon: Target },
  { id: 'profile', label: 'Profile', icon: UserIcon },
  { id: 'achievements', label: 'Achievements', icon: Trophy },
  { id: 'leaderboard', label: 'Leaderboard', icon: BarChart3 },
  { id: 'tutor', label: 'AI Tutor', icon: Brain },
  { id: 'vault', label: 'Evidence Vault', icon: FolderOpen },
  { id: 'portfolio', label: 'Portfolio', icon: Briefcase },
  { id: 'certificates', label: 'Certificates', icon: Award },
  { id: 'instructor', label: 'Instructor', icon: GraduationCap },
];

function UserIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
    </svg>
  );
}

// ─── Sidebar Component ───────────────────────────────────────────────
function Sidebar() {
  const { activeView, setActiveView, sidebarCollapsed, toggleSidebar, student, completedLevels, unlockedAchievements } = useAppStore();

  return (
    <motion.aside
      initial={false}
      animate={{ width: sidebarCollapsed ? 72 : 260 }}
      transition={{ duration: 0.2, ease: 'easeInOut' }}
      className="h-screen bg-card/80 backdrop-blur-xl border-r border-border flex flex-col fixed left-0 top-0 z-40"
    >
      {/* Logo */}
      <div className="flex items-center gap-3 p-3 border-b border-border">
        <div className="w-11 h-11 rounded-lg overflow-hidden flex-shrink-0">
          <img src="/ctp-logo.png" alt="CTP Logo" className="w-full h-full object-cover" />
        </div>
        {!sidebarCollapsed && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="overflow-hidden">
            <h1 className="font-bold text-sm tracking-wide">CysecDon</h1>
            <p className="text-[10px] text-muted-foreground">Testing Platform (CTP)</p>
          </motion.div>
        )}
        <Button variant="ghost" size="icon" className="ml-auto flex-shrink-0" onClick={toggleSidebar}>
          {sidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </Button>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 py-2 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <TooltipProvider key={item.id}>
              <Tooltip delayDuration={0}>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => setActiveView(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-all duration-150 hover:bg-accent/50 ${
                      isActive ? 'bg-accent text-accent-foreground border-r-2 border-emerald-500' : 'text-muted-foreground'
                    }`}
                  >
                    <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-emerald-500' : ''}`} />
                    {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                  </button>
                </TooltipTrigger>
                {sidebarCollapsed && <TooltipContent side="right">{item.label}</TooltipContent>}
              </Tooltip>
            </TooltipProvider>
          );
        })}
      </nav>

      {/* User Stats Footer */}
      {!sidebarCollapsed && (
        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3 mb-3">
            <Avatar className="w-9 h-9">
              <AvatarFallback className="bg-gradient-to-br from-emerald-600 to-cyan-600 text-white text-xs font-bold">
                {student.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="overflow-hidden">
              <p className="text-sm font-medium truncate">{student.name}</p>
              <p className="text-xs text-muted-foreground">{student.rank}</p>
            </div>
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Level {student.currentLevel}/1000</span>
              <span className="text-emerald-500 font-medium">{student.xp} XP</span>
            </div>
            <Progress value={(completedLevels.length / 1000) * 100} className="h-1.5" />
          </div>
          <div className="flex gap-2 mt-3">
            <Badge variant="outline" className="text-[10px] gap-1">
              <Zap className="w-3 h-3" /> {completedLevels.length}
            </Badge>
            <Badge variant="outline" className="text-[10px] gap-1">
              <Trophy className="w-3 h-3" /> {unlockedAchievements.length}
            </Badge>
          </div>
        </div>
      )}
    </motion.aside>
  );
}

// ─── Dashboard View ──────────────────────────────────────────────────
function DashboardView() {
  const { student, completedLevels, unlockedAchievements, submissions, setActiveView, setSelectedLevel } = useAppStore();
  const nextRank = getNextRank(student.xp);
  const totalXP = RANKS[RANKS.length - 1].xpThreshold;

  const recentLevels = useMemo(() => {
    return completedLevels.slice(-5).reverse();
  }, [completedLevels]);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <Card className="bg-gradient-to-r from-emerald-950/50 via-card to-cyan-950/50 border-emerald-500/20 overflow-hidden relative">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-500/10 via-transparent to-cyan-500/10" />
          <CardContent className="p-6 relative">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <img src="/ctp-logo.png" alt="CTP" className="w-16 h-16 rounded-xl object-cover flex-shrink-0 border border-emerald-500/20" />
                <div>
                  <h2 className="text-2xl font-bold mb-1">Welcome back, {student.name}</h2>
                  <p className="text-muted-foreground">Continue your mission at Apex Dynamics Corporation</p>
                  <div className="flex items-center gap-3 mt-3">
                    <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
                      <Shield className="w-3 h-3 mr-1" /> {student.rank}
                    </Badge>
                    <Badge variant="outline" className="gap-1">
                      <Zap className="w-3 h-3" /> {student.xp} XP
                    </Badge>
                    <Badge variant="outline" className="gap-1">
                      <Target className="w-3 h-3" /> Level {student.currentLevel}
                    </Badge>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-5xl font-black bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                  {completedLevels.length}
                </div>
                <p className="text-sm text-muted-foreground">of 1000 levels completed</p>
                <Progress value={(completedLevels.length / 1000) * 100} className="h-2 mt-2 w-48" />
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Challenges Completed', value: student.totalChallengesCompleted, icon: Target, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
          { label: 'Total XP Earned', value: student.xp, icon: Zap, color: 'text-amber-500', bg: 'bg-amber-500/10' },
          { label: 'Achievements Unlocked', value: unlockedAchievements.length, icon: Trophy, color: 'text-purple-500', bg: 'bg-purple-500/10' },
          { label: 'Streak Days', value: student.streakDays, icon: Flame, color: 'text-orange-500', bg: 'bg-orange-500/10' },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <Card className="hover:border-emerald-500/30 transition-colors">
              <CardContent className="p-4">
                <div className={`w-10 h-10 rounded-lg ${stat.bg} flex items-center justify-center mb-3`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Phase Progress & Next Rank */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Phase Progress */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <Layers className="w-5 h-5 text-emerald-500" /> Phase Progress
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {PHASES.map((phase) => {
              const progress = getPhaseProgress(phase.id, new Set(completedLevels));
              const isActive = student.currentLevel >= phase.levelRange[0] && student.currentLevel <= phase.levelRange[1];
              return (
                <div
                  key={phase.id}
                  className={`p-3 rounded-lg border transition-colors cursor-pointer hover:bg-accent/30 ${isActive ? 'border-emerald-500/50 bg-emerald-500/5' : 'border-border'}`}
                  onClick={() => { setActiveView('missions'); }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{phase.icon}</span>
                      <div>
                        <p className="text-sm font-medium">{phase.name}</p>
                        <p className="text-xs text-muted-foreground">Levels {phase.levelRange[0]}–{phase.levelRange[1]}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {isActive && <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30 text-[10px]">Active</Badge>}
                      <span className="text-sm font-medium" style={{ color: phase.color }}>{progress}%</span>
                    </div>
                  </div>
                  <Progress value={progress} className="h-1.5" />
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Rank Progress & Skills */}
        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-amber-500" /> Rank Progress
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center mb-4">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 flex items-center justify-center mx-auto mb-2 border-2 border-emerald-500/30">
                  <Shield className="w-10 h-10 text-emerald-500" />
                </div>
                <p className="font-bold text-lg">{student.rank}</p>
                {nextRank && (
                  <p className="text-xs text-muted-foreground">
                    {nextRank.xpNeeded} XP to <span className="text-emerald-400">{nextRank.name}</span>
                  </p>
                )}
              </div>
              <Progress value={(student.xp / totalXP) * 100} className="h-2" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Activity className="w-5 h-5 text-cyan-500" /> Skill Map
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {SKILL_CATEGORIES.map((skill) => (
                <div key={skill}>
                  <div className="flex justify-between text-xs mb-1">
                    <span>{skill}</span>
                    <span className="text-emerald-400">{student.skills[skill] || 0}%</span>
                  </div>
                  <Progress value={student.skills[skill] || 0} className="h-1.5" />
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Story Mode & Continue */}
      <Card className="bg-gradient-to-r from-card via-emerald-950/20 to-card border-emerald-500/20">
        <CardContent className="p-6">
          <div className="flex items-center gap-2 mb-3">
            <BookOpen className="w-5 h-5 text-emerald-500" />
            <h3 className="font-bold text-lg">Story Mode: Apex Dynamics Corporation</h3>
          </div>
          <p className="text-muted-foreground text-sm mb-4">
            You are a penetration tester hired by Apex Dynamics Corporation. As you progress through the levels, you uncover misconfigurations, vulnerabilities, insider threats, data leaks, phishing campaigns, compromised infrastructure, cloud exposures, and advanced attacker activity. Your next mission awaits.
          </p>
          <Button
            className="bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500"
            onClick={() => {
              setSelectedLevel(student.currentLevel);
              setActiveView('mission-detail');
            }}
          >
            <Play className="w-4 h-4 mr-2" /> Continue Mission — Level {student.currentLevel}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

// ─── Missions View ───────────────────────────────────────────────────
function MissionsView() {
  const { levels, completedLevels, setActiveView, setSelectedLevel } = useAppStore();
  const [selectedPhase, setSelectedPhase] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all');

  const completedSet = new Set(completedLevels);

  const filteredLevels = useMemo(() => {
    let filtered = levels;
    if (selectedPhase) {
      filtered = filtered.filter(l => l.phase === selectedPhase);
    }
    if (difficultyFilter !== 'all') {
      filtered = filtered.filter(l => l.difficulty === difficultyFilter);
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(l =>
        l.title.toLowerCase().includes(q) ||
        l.topic.toLowerCase().includes(q) ||
        l.explanation.toLowerCase().includes(q)
      );
    }
    return filtered;
  }, [levels, selectedPhase, searchQuery, difficultyFilter]);

  const displayedLevels = filteredLevels.slice(0, 100);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Missions</h2>
          <p className="text-muted-foreground text-sm">Choose your mission — each level builds on previous knowledge</p>
        </div>
        <Badge variant="outline" className="gap-1">
          <Check className="w-3 h-3" /> {completedLevels.length}/1000 Complete
        </Badge>
      </div>

      {/* Phase Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        <Button
          variant={selectedPhase === null ? 'default' : 'outline'}
          size="sm"
          onClick={() => setSelectedPhase(null)}
          className="flex-shrink-0"
        >
          All Phases
        </Button>
        {PHASES.map(phase => (
          <Button
            key={phase.id}
            variant={selectedPhase === phase.id ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedPhase(phase.id)}
            className="flex-shrink-0 gap-1"
            style={selectedPhase === phase.id ? { backgroundColor: phase.color, borderColor: phase.color } : {}}
          >
            <span>{phase.icon}</span>
            <span className="hidden md:inline">{phase.name}</span>
          </Button>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search missions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto">
          {['all', 'Beginner', 'Intermediate', 'Advanced', 'Expert', 'Elite', 'Nightmare'].map(d => (
            <Button
              key={d}
              variant={difficultyFilter === d ? 'default' : 'outline'}
              size="sm"
              onClick={() => setDifficultyFilter(d)}
              className="flex-shrink-0 text-xs"
            >
              {d === 'all' ? 'All' : d}
            </Button>
          ))}
        </div>
      </div>

      {/* Level Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
        {displayedLevels.map((level) => {
          const isCompleted = completedSet.has(level.levelNumber);
          const isLocked = level.prerequisiteLevel !== null && !completedSet.has(level.prerequisiteLevel) && level.levelNumber > 1;
          const diffColor = DIFFICULTY_COLORS[level.difficulty];

          return (
            <motion.div
              key={level.levelNumber}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.15 }}
            >
              <Card
                className={`cursor-pointer transition-all duration-200 hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-500/5 ${isCompleted ? 'border-emerald-500/30 bg-emerald-500/5' : ''} ${isLocked ? 'opacity-60' : ''}`}
                onClick={() => {
                  if (!isLocked) {
                    setSelectedLevel(level.levelNumber);
                    setActiveView('mission-detail');
                  }
                }}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-md flex items-center justify-center text-xs font-bold" style={{ backgroundColor: `${diffColor}20`, color: diffColor }}>
                        {level.levelNumber}
                      </div>
                      <div>
                        <p className="text-sm font-medium line-clamp-1">{level.title}</p>
                        <p className="text-xs text-muted-foreground">{level.topic}</p>
                      </div>
                    </div>
                    {isCompleted ? (
                      <Check className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                    ) : isLocked ? (
                      <Lock className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                    ) : null}
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge variant="outline" className="text-[10px]" style={{ borderColor: diffColor, color: diffColor }}>
                      {level.difficulty}
                    </Badge>
                    <Badge variant="outline" className="text-[10px] gap-1">
                      <Zap className="w-3 h-3" /> {level.xpReward} XP
                    </Badge>
                    {level.curveBallType && (
                      <Badge variant="outline" className="text-[10px] gap-1 text-orange-400 border-orange-500/30">
                        <AlertTriangle className="w-3 h-3" /> Curve Ball
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {filteredLevels.length > 100 && (
        <div className="text-center text-sm text-muted-foreground py-4">
          Showing 100 of {filteredLevels.length} missions. Use filters to narrow results.
        </div>
      )}
    </div>
  );
}

// ─── Mission Detail View ─────────────────────────────────────────────
function MissionDetailView() {
  const { selectedLevelId, levels, completedLevels, submitFlag, addSubmission, setActiveView, setSelectedLevel, student } = useAppStore();
  const [flagInput, setFlagInput] = useState('');
  const [showHints, setShowHints] = useState(false);
  const [hintsRevealed, setHintsRevealed] = useState(0);
  const [activeTab, setActiveTab] = useState('challenge');
  const [docForm, setDocForm] = useState({ commands: '', findings: '', analysis: '', remediation: '', lessons: '' });
  const [refForm, setRefForm] = useState({ learned: '', difficult: '', solved: '', topics: '', differently: '' });

  const level = levels.find(l => l.levelNumber === selectedLevelId);
  if (!level) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Target className="w-16 h-16 text-muted-foreground mb-4" />
        <p className="text-muted-foreground">No mission selected</p>
        <Button variant="outline" className="mt-4" onClick={() => setActiveView('missions')}>Browse Missions</Button>
      </div>
    );
  }

  const isCompleted = new Set(completedLevels).has(level.levelNumber);
  const phase = PHASES.find(p => p.id === level.phase);
  const diffColor = DIFFICULTY_COLORS[level.difficulty];

  const handleSubmitFlag = () => {
    if (!flagInput.trim()) {
      toast.error('Please enter your answer');
      return;
    }
    // Auto-wrap in CYSECDON{} if user didn't include it
    const fullFlag = flagInput.trim().match(/^CYSECDON\{.+\}$/i) ? flagInput.trim() : `CYSECDON{${flagInput.trim()}}`;
    const correct = submitFlag(level.levelNumber, fullFlag);
    if (correct) {
      toast.success(`Correct! +${level.xpReward} XP earned!`, {
        description: `Level ${level.levelNumber}: ${level.title} — Completed!`,
      });
    } else {
      toast.error('Incorrect answer. Try again!');
    }
  };

  const handleSubmitDocumentation = () => {
    if (!docForm.commands || !docForm.findings) {
      toast.error('Commands used and findings are required');
      return;
    }
    addSubmission({
      id: `sub-${Date.now()}`,
      levelId: level.levelNumber,
      flagSubmitted: level.flag,
      isCorrect: true,
      xpEarned: level.xpReward,
      commandsUsed: docForm.commands,
      findings: docForm.findings,
      analysis: docForm.analysis,
      remediation: docForm.remediation,
      lessonsLearned: docForm.lessons,
      whatLearned: refForm.learned,
      whatWasDifficult: refForm.difficult,
      howSolved: refForm.solved,
      whichTopicsHelped: refForm.topics,
      whatDifferently: refForm.differently,
      bonusCompleted: false,
      bonusXpEarned: 0,
      timeSpent: 0,
      hintsUsed: hintsRevealed,
      status: 'approved',
      createdAt: new Date().toISOString(),
    });
    toast.success('Documentation submitted successfully!');
  };

  return (
    <div className="space-y-6">
      {/* Back Button & Header */}
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => setActiveView('missions')}>
          <ChevronLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs" style={{ borderColor: diffColor, color: diffColor }}>
              {level.difficulty}
            </Badge>
            <Badge variant="outline" className="text-xs gap-1">
              <Zap className="w-3 h-3" /> {level.xpReward} XP
            </Badge>
            {isCompleted && <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30 text-xs">Completed</Badge>}
            {level.curveBallType && (
              <Badge variant="outline" className="text-xs gap-1 text-orange-400 border-orange-500/30">
                <AlertTriangle className="w-3 h-3" /> {level.curveBallType}
              </Badge>
            )}
          </div>
          <h2 className="text-xl font-bold mt-1">Level {level.levelNumber}: {level.title}</h2>
          <p className="text-sm text-muted-foreground">{phase?.icon} {phase?.name} — {level.topic}</p>
        </div>
      </div>

      {/* Level Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="w-full justify-start overflow-x-auto">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="story">Story</TabsTrigger>
          <TabsTrigger value="challenge">Challenge</TabsTrigger>
          <TabsTrigger value="documentation">Documentation</TabsTrigger>
          <TabsTrigger value="reflection">Reflection</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4 mt-4">
          {/* Explanation */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-emerald-500" /> Explanation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">{level.explanation}</p>
            </CardContent>
          </Card>

          {/* Objectives */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Target className="w-4 h-4 text-amber-500" /> Objectives
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {level.objectives.map((obj, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Bonus Objectives */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Star className="w-4 h-4 text-amber-400" /> Bonus Objectives
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {level.bonusObjectives.map((obj, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <Star className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Curve Ball Warning */}
          {level.curveBallType && (
            <Card className="border-orange-500/30 bg-orange-500/5">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm text-orange-400">Curve Ball: {level.curveBallType}</p>
                    <p className="text-xs text-muted-foreground mt-1">{level.curveBallDescription}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="story" className="mt-4">
          <Card className="bg-gradient-to-br from-card via-emerald-950/20 to-card border-emerald-500/20">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-5 h-5 text-emerald-500" />
                <h3 className="font-bold">Apex Dynamics Corporation — Mission Briefing</h3>
              </div>
              <div className="prose prose-sm prose-invert max-w-none">
                <p className="text-muted-foreground leading-relaxed">{level.storyContext}</p>
              </div>
              <Separator className="my-4" />
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Clock className="w-3 h-3" />
                <span>Phase {level.phase} • Level {level.levelNumber} • {level.difficulty}</span>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="challenge" className="space-y-4 mt-4">
          {/* Scenario */}
          <Card className="border-purple-500/20 bg-purple-500/5">
            <CardContent className="p-5">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                  <FileCode className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <h3 className="font-bold text-sm mb-2 text-purple-300">SCENARIO</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{level.challenge.scenario}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* The Question */}
          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardContent className="p-5">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                  <Target className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-bold text-sm mb-2 text-emerald-300">YOUR MISSION</h3>
                  <p className="text-sm leading-relaxed font-medium">{level.challenge.question}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Data to Analyze */}
          <Card className="border-cyan-500/20">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-cyan-400" /> Data to Analyze
                </CardTitle>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-[10px] gap-1">
                    <Monitor className="w-3 h-3" /> {level.challenge.dataType.toUpperCase()}
                  </Badge>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 gap-1 text-xs"
                    onClick={() => { navigator.clipboard.writeText(level.challenge.data); toast.success('Copied to clipboard!'); }}
                  >
                    <Copy className="w-3 h-3" /> Copy
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="bg-[#0d1117] rounded-lg border border-[#30363d] overflow-hidden">
                <div className="flex items-center gap-1.5 px-4 py-2 bg-[#161b22] border-b border-[#30363d]">
                  <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                  <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                  <span className="w-3 h-3 rounded-full bg-[#28c840]" />
                  <span className="text-xs text-[#8b949e] ml-2 font-mono">
                    {level.challenge.dataType === 'terminal' ? 'terminal' :
                     level.challenge.dataType === 'http' ? 'http-request' :
                     level.challenge.dataType === 'email' ? 'email-headers' :
                     level.challenge.dataType === 'log' ? 'log-viewer' :
                     level.challenge.dataType === 'pcap' ? 'wireshark' :
                     level.challenge.dataType === 'config' ? 'config-file' :
                     level.challenge.dataType === 'code' ? 'source-code' :
                     level.challenge.dataType === 'json' ? 'json-viewer' :
                     level.challenge.dataType === 'xml' ? 'xml-viewer' :
                     level.challenge.dataType === 'table' ? 'data-table' : 'output'}
                  </span>
                </div>
                <pre className="p-4 text-[13px] leading-relaxed text-[#c9d1d9] font-mono overflow-x-auto whitespace-pre-wrap max-h-96 overflow-y-auto">
                  <code>{level.challenge.data}</code>
                </pre>
              </div>
            </CardContent>
          </Card>

          {/* Hints */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-amber-400" /> Hints
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {level.hints.map((hint, i) => (
                  <div key={i} className="flex items-start gap-2">
                    {i < hintsRevealed ? (
                      <>
                        <Eye className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                        <p className="text-sm">{hint}</p>
                      </>
                    ) : (
                      <>
                        <EyeOff className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-muted-foreground italic">Hint {i + 1} hidden — click to reveal</p>
                      </>
                    )}
                  </div>
                ))}
              </div>
              {hintsRevealed < level.hints.length && (
                <Button variant="outline" size="sm" className="mt-3" onClick={() => setHintsRevealed(prev => prev + 1)}>
                  <Lightbulb className="w-3 h-3 mr-1" /> Reveal Next Hint
                </Button>
              )}
            </CardContent>
          </Card>

          {/* Hidden Clues */}
          <Card className="border-cyan-500/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Search className="w-4 h-4 text-cyan-500" /> Hidden Clues
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible>
                {level.hiddenClues.map((clue, i) => (
                  <AccordionItem key={i} value={`clue-${i}`}>
                    <AccordionTrigger className="text-sm text-muted-foreground">Clue {i + 1} (click to reveal)</AccordionTrigger>
                    <AccordionContent className="text-sm">{clue}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>

          {/* Answer Submission — Simplified */}
          {isCompleted ? (
            <Card className="border-emerald-500/40 bg-emerald-500/10">
              <CardContent className="p-5">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-7 h-7 text-emerald-400" />
                  </div>
                  <div>
                    <p className="font-bold text-emerald-300 text-base">Challenge Complete!</p>
                    <p className="text-sm text-muted-foreground">+{level.xpReward} XP earned</p>
                    <p className="text-xs font-mono text-muted-foreground mt-1">Answer: {level.flag}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="border-amber-500/30 bg-amber-500/5">
              <CardContent className="p-5">
                <h3 className="font-bold text-sm mb-3 text-amber-300 flex items-center gap-2">
                  <KeyRound className="w-4 h-4" /> YOUR ANSWER
                </h3>
                <div className="flex items-center gap-0">
                  <span className="px-3 py-2.5 bg-muted/50 border border-r-0 border-input rounded-l-md text-sm font-mono text-muted-foreground whitespace-nowrap select-none">CYSECDON{'{'}</span>
                  <Input
                    placeholder={getFormatExample(level.topic).example}
                    value={flagInput}
                    onChange={(e) => setFlagInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSubmitFlag()}
                    className="font-mono rounded-none border-x-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-emerald-500/50"
                    autoFocus
                  />
                  <span className="px-3 py-2.5 bg-muted/50 border border-l-0 border-input rounded-r-md text-sm font-mono text-muted-foreground select-none">{'}'}</span>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-2">
                    <Info className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                    <p className="text-xs text-muted-foreground">
                      {getFormatExample(level.topic).hint}
                    </p>
                  </div>
                  <Button
                    onClick={handleSubmitFlag}
                    disabled={!flagInput.trim()}
                    className="bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500"
                  >
                    <Send className="w-4 h-4 mr-2" /> Submit Answer
                  </Button>
                </div>
                <div className="mt-3 p-2.5 rounded-md bg-muted/30 border border-border/50">
                  <p className="text-[11px] text-muted-foreground mb-1.5 font-medium">Format Examples:</p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1">
                    <span className="text-[11px] font-mono text-cyan-400/80">
                      e.g. CYSECDON{'{'}{getFormatExample(level.topic).example}{'}'}
                    </span>
                    <span className="text-[11px] font-mono text-muted-foreground/60">
                      just type: <span className="text-emerald-400/80">{getFormatExample(level.topic).example}</span>
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="documentation" className="space-y-4 mt-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-400" /> Documentation Requirements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">{level.documentationReqs}</p>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-1 block">Commands Used *</label>
                  <Textarea placeholder="List all commands you used..." value={docForm.commands} onChange={e => setDocForm({...docForm, commands: e.target.value})} className="font-mono text-sm" rows={3} />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Findings *</label>
                  <Textarea placeholder="What did you discover?" value={docForm.findings} onChange={e => setDocForm({...docForm, findings: e.target.value})} rows={3} />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Analysis</label>
                  <Textarea placeholder="Analyze your findings..." value={docForm.analysis} onChange={e => setDocForm({...docForm, analysis: e.target.value})} rows={3} />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Remediation</label>
                  <Textarea placeholder="How would you fix these issues?" value={docForm.remediation} onChange={e => setDocForm({...docForm, remediation: e.target.value})} rows={3} />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Lessons Learned</label>
                  <Textarea placeholder="What did you learn?" value={docForm.lessons} onChange={e => setDocForm({...docForm, lessons: e.target.value})} rows={3} />
                </div>
                <Button onClick={handleSubmitDocumentation} className="bg-emerald-600 hover:bg-emerald-500">
                  <FileText className="w-4 h-4 mr-1" /> Submit Documentation
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reflection" className="space-y-4 mt-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Brain className="w-4 h-4 text-purple-400" /> Reflection Questions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">Take time to reflect on your learning. These entries are stored in your journal.</p>
              <div className="space-y-4">
                {[
                  { key: 'learned' as const, question: level.reflectionQuestions[0] },
                  { key: 'difficult' as const, question: level.reflectionQuestions[1] },
                  { key: 'solved' as const, question: level.reflectionQuestions[2] },
                  { key: 'topics' as const, question: level.reflectionQuestions[3] },
                  { key: 'differently' as const, question: level.reflectionQuestions[4] },
                ].map((item, i) => (
                  <div key={i}>
                    <label className="text-sm font-medium mb-1 block">{item.question}</label>
                    <Textarea
                      placeholder="Write your reflection..."
                      value={refForm[item.key]}
                      onChange={e => setRefForm({...refForm, [item.key]: e.target.value})}
                      rows={2}
                    />
                  </div>
                ))}
                <Button onClick={() => {
                  const { addJournalEntry } = useAppStore.getState();
                  addJournalEntry({
                    id: `journal-${Date.now()}`,
                    levelId: level.levelNumber,
                    content: JSON.stringify(refForm),
                    mood: 'confident',
                    createdAt: new Date().toISOString(),
                  });
                  toast.success('Reflection saved to your journal!');
                }} className="bg-purple-600 hover:bg-purple-500">
                  <Brain className="w-4 h-4 mr-1" /> Save Reflection
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Navigation */}
      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={() => {
            const prev = level.levelNumber - 1;
            if (prev >= 1) setSelectedLevel(prev);
          }}
          disabled={level.levelNumber <= 1}
        >
          <ChevronLeft className="w-4 h-4 mr-1" /> Previous
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            const next = level.levelNumber + 1;
            if (next <= 1000) setSelectedLevel(next);
          }}
          disabled={level.levelNumber >= 1000}
        >
          Next <ChevronRight className="w-4 h-4 ml-1" />
        </Button>
      </div>
    </div>
  );
}

// ─── Profile View ────────────────────────────────────────────────────
function ProfileView() {
  const { student, completedLevels, unlockedAchievements, submissions, updateStudentProfile } = useAppStore();
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState({ name: student.name, email: student.email, bio: student.bio, cohort: student.cohort, country: student.country });

  const completedSet = new Set(completedLevels);
  const nextRank = getNextRank(student.xp);

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card className="bg-gradient-to-r from-card via-emerald-950/30 to-card border-emerald-500/20 overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-emerald-500/5 via-transparent to-cyan-500/5" />
        <CardContent className="p-6 relative">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-emerald-600 to-cyan-600 flex items-center justify-center border-4 border-emerald-500/30">
              <span className="text-3xl font-bold text-white">
                {student.name.split(' ').map(n => n[0]).join('')}
              </span>
            </div>
            <div className="text-center md:text-left flex-1">
              <h2 className="text-2xl font-bold">{student.name}</h2>
              <p className="text-muted-foreground">{student.rank} • {student.cohort}</p>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mt-2">
                <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30"><Shield className="w-3 h-3 mr-1" />{student.rank}</Badge>
                <Badge variant="outline" className="gap-1"><Zap className="w-3 h-3" />{student.xp} XP</Badge>
                <Badge variant="outline" className="gap-1"><Target className="w-3 h-3" />Level {student.currentLevel}</Badge>
                <Badge variant="outline" className="gap-1"><Trophy className="w-3 h-3" />{unlockedAchievements.length} Achievements</Badge>
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={() => setEditing(!editing)}>
              {editing ? 'Done' : 'Edit Profile'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {editing && (
        <Card>
          <CardContent className="p-4 space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div><label className="text-sm font-medium mb-1 block">Name</label><Input value={editForm.name} onChange={e => setEditForm({...editForm, name: e.target.value})} /></div>
              <div><label className="text-sm font-medium mb-1 block">Email</label><Input value={editForm.email} onChange={e => setEditForm({...editForm, email: e.target.value})} /></div>
              <div><label className="text-sm font-medium mb-1 block">Cohort</label><Input value={editForm.cohort} onChange={e => setEditForm({...editForm, cohort: e.target.value})} /></div>
              <div><label className="text-sm font-medium mb-1 block">Country</label><Input value={editForm.country} onChange={e => setEditForm({...editForm, country: e.target.value})} /></div>
            </div>
            <div><label className="text-sm font-medium mb-1 block">Bio</label><Textarea value={editForm.bio} onChange={e => setEditForm({...editForm, bio: e.target.value})} /></div>
            <Button onClick={() => { updateStudentProfile(editForm); toast.success('Profile updated!'); setEditing(false); }} className="bg-emerald-600 hover:bg-emerald-500">
              Save Changes
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Stats & Skills */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Challenges Completed', value: student.totalChallengesCompleted },
                { label: 'Total XP', value: student.xp },
                { label: 'Current Level', value: `${student.currentLevel}/1000` },
                { label: 'Documentation Submitted', value: student.totalDocumentationSubmitted },
                { label: 'Reflections Written', value: student.totalReflectionsWritten },
                { label: 'Streak Days', value: student.streakDays },
                { label: 'Time Spent', value: `${student.totalTimeSpent}m` },
                { label: 'Achievements', value: `${unlockedAchievements.length}/8` },
              ].map((stat, i) => (
                <div key={i} className="p-3 rounded-lg bg-muted/30">
                  <p className="text-lg font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Skill Progress</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {SKILL_CATEGORIES.map((skill) => (
              <div key={skill}>
                <div className="flex justify-between text-sm mb-1">
                  <span>{skill}</span>
                  <span className="text-emerald-400 font-medium">{student.skills[skill] || 0}%</span>
                </div>
                <Progress value={student.skills[skill] || 0} className="h-2" />
              </div>
            ))}
            <Separator className="my-3" />
            <div>
              <p className="text-sm font-medium mb-2">Rank Progress</p>
              <p className="text-xs text-muted-foreground mb-2">
                Current: <span className="text-emerald-400 font-medium">{student.rank}</span>
                {nextRank && <> — Next: <span className="text-cyan-400">{nextRank.name}</span> ({nextRank.xpNeeded} XP needed)</>}
              </p>
              <Progress value={Math.min(100, (student.xp / 100000) * 100)} className="h-2" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Submissions */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          {submissions.length === 0 ? (
            <p className="text-sm text-muted-foreground py-8 text-center">No submissions yet. Start a mission to begin!</p>
          ) : (
            <div className="space-y-2">
              {submissions.slice(-5).reverse().map((sub) => (
                <div key={sub.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                  <div className="flex items-center gap-3">
                    {sub.isCorrect ? <Check className="w-4 h-4 text-emerald-500" /> : <X className="w-4 h-4 text-red-500" />}
                    <div>
                      <p className="text-sm font-medium">Level {sub.levelId}</p>
                      <p className="text-xs text-muted-foreground">{sub.createdAt}</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs">+{sub.xpEarned} XP</Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

// ─── Achievements View ───────────────────────────────────────────────
function AchievementsView() {
  const { unlockedAchievements, completedLevels, student } = useAppStore();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Achievements</h2>
        <p className="text-muted-foreground text-sm">Earn badges and certificates as you progress through 1000 levels</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ACHIEVEMENTS.map((achievement) => {
          const isUnlocked = unlockedAchievements.includes(achievement.id);
          const progress = Math.min(100, (completedLevels.length / achievement.levelRequirement) * 100);

          return (
            <motion.div key={achievement.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <Card className={`transition-all duration-300 ${isUnlocked ? 'border-emerald-500/30 bg-emerald-500/5' : 'opacity-70'}`}>
                <CardContent className="p-5">
                  <div className="flex items-start gap-4">
                    <div
                      className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                      style={{ backgroundColor: isUnlocked ? `${achievement.badgeColor}20` : 'rgba(255,255,255,0.05)' }}
                    >
                      {isUnlocked ? achievement.icon : <Lock className="w-6 h-6 text-muted-foreground" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-sm">{achievement.name}</h3>
                        {isUnlocked && <Check className="w-4 h-4 text-emerald-500" />}
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">{achievement.description}</p>
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className="text-[10px]">Level {achievement.levelRequirement} Required</Badge>
                        <Badge variant="outline" className="text-[10px]" style={{ borderColor: achievement.badgeColor, color: achievement.badgeColor }}>
                          {achievement.category}
                        </Badge>
                      </div>
                      <Progress value={progress} className="h-1.5 mt-2" />
                      <p className="text-[10px] text-muted-foreground mt-1">{completedLevels.length}/{achievement.levelRequirement} levels</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Leaderboard View ────────────────────────────────────────────────
function LeaderboardView() {
  const { student, completedLevels } = useAppStore();
  const [activeTab, setActiveTab] = useState('global');

  // Simulated leaderboard data
  const leaderboardData = useMemo(() => {
    const names = [
      'ShadowByte', 'CipherStorm', 'NetPhantom', 'RootAccess', 'ZeroDayHunter',
      'PacketWraith', 'ByteCrusher', 'ShellShock', 'ExploitKing', 'DarkTrace',
      'ProxyPirate', 'HashBreaker', 'VulnScout', 'RedTeamAlpha', 'PenTestPro',
      student.name, 'NexusHacker', 'BinaryGhost', 'AccessKey', 'TorMaster'
    ];
    return names.map((name, i) => ({
      rank: i + 1,
      name,
      xp: Math.max(0, 95000 - i * 4500 + Math.floor(Math.random() * 2000)),
      level: Math.max(1, 1000 - i * 45 + Math.floor(Math.random() * 20)),
      completed: Math.max(0, 950 - i * 40 + Math.floor(Math.random() * 15)),
      accuracy: Math.max(60, 98 - i * 1.5 + Math.random() * 3).toFixed(1),
      country: ['Nigeria', 'Ghana', 'Kenya', 'South Africa', 'USA', 'UK', 'India', 'Germany', 'Brazil', 'Canada'][i % 10],
      cohort: ['Alpha-1', 'Alpha-2', 'Beta-1', 'Beta-2', 'Gamma-1'][i % 5],
    })).sort((a, b) => b.xp - a.xp).map((item, i) => ({ ...item, rank: i + 1 }));
  }, [student.name]);

  const tabs = [
    { id: 'global', label: 'Global', icon: Globe },
    { id: 'cohort', label: 'Cohort', icon: Users },
    { id: 'country', label: 'Country', icon: Map },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Leaderboard</h2>
        <p className="text-muted-foreground text-sm">See how you rank against other operators</p>
      </div>

      {/* Your Position */}
      <Card className="bg-gradient-to-r from-card via-emerald-950/20 to-card border-emerald-500/20">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <Trophy className="w-5 h-5 text-emerald-500" />
              </div>
              <div>
                <p className="font-medium">{student.name}</p>
                <p className="text-xs text-muted-foreground">Your Position</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-emerald-400">#{leaderboardData.find(p => p.name === student.name)?.rank || '—'}</p>
              <p className="text-xs text-muted-foreground">{student.xp} XP</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          {tabs.map(tab => (
            <TabsTrigger key={tab.id} value={tab.id} className="gap-1">
              <tab.icon className="w-4 h-4" /> {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {tabs.map(tab => (
          <TabsContent key={tab.id} value={tab.id} className="mt-4">
            <Card>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left p-3 text-xs text-muted-foreground font-medium">Rank</th>
                        <th className="text-left p-3 text-xs text-muted-foreground font-medium">Operator</th>
                        <th className="text-left p-3 text-xs text-muted-foreground font-medium hidden md:table-cell">Level</th>
                        <th className="text-left p-3 text-xs text-muted-foreground font-medium">XP</th>
                        <th className="text-left p-3 text-xs text-muted-foreground font-medium hidden lg:table-cell">Accuracy</th>
                      </tr>
                    </thead>
                    <tbody>
                      {leaderboardData.slice(0, 20).map((player) => {
                        const isYou = player.name === student.name;
                        return (
                          <tr key={player.rank} className={`border-b border-border/50 transition-colors ${isYou ? 'bg-emerald-500/10' : 'hover:bg-muted/30'}`}>
                            <td className="p-3">
                              <span className={`text-sm font-bold ${player.rank <= 3 ? 'text-amber-400' : ''}`}>
                                {player.rank <= 3 ? ['🥇', '🥈', '🥉'][player.rank - 1] : `#${player.rank}`}
                              </span>
                            </td>
                            <td className="p-3">
                              <div className="flex items-center gap-2">
                                <Avatar className="w-7 h-7">
                                  <AvatarFallback className="text-[10px]">{player.name.slice(0, 2).toUpperCase()}</AvatarFallback>
                                </Avatar>
                                <span className={`text-sm ${isYou ? 'text-emerald-400 font-medium' : ''}`}>{player.name}</span>
                                {isYou && <Badge className="text-[9px] bg-emerald-500/20 text-emerald-400">You</Badge>}
                              </div>
                            </td>
                            <td className="p-3 text-sm hidden md:table-cell">{player.level}</td>
                            <td className="p-3 text-sm font-medium">{player.xp.toLocaleString()}</td>
                            <td className="p-3 text-sm hidden lg:table-cell">{player.accuracy}%</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}

// ─── AI Tutor View ───────────────────────────────────────────────────
function AITutorView() {
  const { student, completedLevels } = useAppStore();
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'ai'; content: string }>>([
    { role: 'ai', content: `Hello, ${student.name}! I'm your AI Tutor. I'm here to guide you through cybersecurity concepts, give you hints, review your work, and suggest study areas. I'll never give you direct answers — instead, I'll help you discover them yourself. What would you like to learn about today?` }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const getAIResponse = useCallback((userMsg: string): string => {
    const lower = userMsg.toLowerCase();

    if (lower.includes('hint') || lower.includes('stuck')) {
      return "I can see you might be stuck. Let me guide you with a question instead: What have you tried so far? Sometimes the best approach is to break the problem into smaller steps. Think about the kill chain — where does your current challenge fit in the overall process? Consider what tools or techniques you've already learned that might apply here.";
    }
    if (lower.includes('osi') || lower.includes('network')) {
      return "The OSI Model is the backbone of networking knowledge. Think of it as a 7-layer cake: Physical, Data Link, Network, Transport, Session, Presentation, and Application. Each layer serves a specific purpose. When troubleshooting, ask yourself: 'At which layer is this communication failing?' That question alone will narrow your investigation significantly. What specific aspect of networking are you working on?";
    }
    if (lower.includes('nmap') || lower.includes('scan')) {
      return "Nmap is your Swiss Army knife for network discovery. Before jumping to aggressive scans, consider: What's your objective? If you're trying to be stealthy, SYN scans (-sS) are quieter than connect scans (-sT). If you need version info, -sV is your friend. And always, always consider the legal and ethical implications before scanning any network. What type of scan are you trying to perform?";
    }
    if (lower.includes('sql') || lower.includes('injection')) {
      return "SQL Injection is one of the most critical web vulnerabilities. The key insight is: never trust user input. When testing for SQLi, think about how the application constructs its database queries. Can you break out of the intended query? Start with simple payloads like a single quote and observe how the application responds. What web application are you testing?";
    }
    if (lower.includes('metasploit') || lower.includes('exploit')) {
      return "Metasploit is a powerful framework, but remember: it's a tool, not a methodology. Before using any exploit module, ask yourself: Do I understand the vulnerability it targets? Am I using it in the right context? Could my action cause unintended damage? Understanding the 'why' behind an exploit is more valuable than knowing the 'how'. What service are you trying to exploit?";
    }
    if (lower.includes('weak') || lower.includes('improve') || lower.includes('study')) {
      const skills = student.skills;
      const weakest = Object.entries(skills).sort(([,a], [,b]) => a - b)[0];
      if (weakest && weakest[1] < 50) {
        return `Based on your skill map, ${weakest[0]} seems to be an area where you could improve (currently at ${weakest[1]}%). I recommend going back to earlier challenges in that domain and ensuring you truly understand the fundamentals before moving to more advanced topics. Remember: a strong foundation makes everything else easier. Would you like me to suggest specific levels to revisit?`;
      }
      return "You're making great progress across all skill areas! My recommendation is to focus on connecting concepts across domains. The most skilled operators don't just know individual tools — they understand how networking, enumeration, and exploitation all fit together. Try revisiting earlier challenges with new knowledge and see if you find things you missed.";
    }

    return "That's a great question! In cybersecurity, the most important skill is learning to think like both an attacker and a defender. Whatever concept you're exploring, try to understand it from both perspectives. Ask yourself: 'How would I use this technique? How would I detect someone using it against me?' This dual perspective is what separates good operators from great ones. What specific topic would you like to dive deeper into?";
  }, [student]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = getAIResponse(userMsg);
      setMessages(prev => [...prev, { role: 'ai', content: response }]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  return (
    <div className="space-y-6 h-[calc(100vh-8rem)]">
      <div>
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Brain className="w-7 h-7 text-purple-500" /> AI Tutor
        </h2>
        <p className="text-muted-foreground text-sm">Your personal cybersecurity mentor — guides you to discover answers, never reveals them</p>
      </div>

      <Card className="flex-1 flex flex-col">
        <ScrollArea className="flex-1 p-4 max-h-[calc(100vh-16rem)]">
          <div className="space-y-4">
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[80%] p-3 rounded-lg text-sm ${
                  msg.role === 'user'
                    ? 'bg-emerald-600/20 text-emerald-100 ml-auto'
                    : 'bg-muted/50 border border-border'
                }`}>
                  {msg.role === 'ai' && (
                    <div className="flex items-center gap-1 mb-1 text-xs text-purple-400">
                      <Sparkles className="w-3 h-3" /> AI Tutor
                    </div>
                  )}
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                </div>
              </motion.div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-muted/50 border border-border p-3 rounded-lg">
                  <div className="flex items-center gap-1 text-xs text-purple-400 mb-1">
                    <Sparkles className="w-3 h-3" /> AI Tutor
                  </div>
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                    <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        <div className="p-4 border-t border-border">
          <div className="flex gap-2">
            <Input
              placeholder="Ask about any cybersecurity topic..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
            />
            <Button onClick={handleSend} className="bg-purple-600 hover:bg-purple-500">
              <Send className="w-4 h-4" />
            </Button>
          </div>
          <div className="flex gap-2 mt-2 flex-wrap">
            {['Give me a hint', 'Explain OSI model', 'How to use Nmap', 'SQL Injection basics', 'What are my weak areas?'].map(q => (
              <Button key={q} variant="outline" size="sm" className="text-xs" onClick={() => { setInput(q); }}>
                {q}
              </Button>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}

// ─── Evidence Vault View ─────────────────────────────────────────────
function EvidenceVaultView() {
  const { evidence, addEvidence } = useAppStore();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newEvidence, setNewEvidence] = useState({ type: 'notes', title: '', content: '' });

  const handleAdd = () => {
    if (!newEvidence.title) return;
    addEvidence({
      id: `ev-${Date.now()}`,
      levelId: null,
      type: newEvidence.type,
      title: newEvidence.title,
      content: newEvidence.content,
      fileName: '',
      createdAt: new Date().toISOString(),
    });
    setNewEvidence({ type: 'notes', title: '', content: '' });
    setShowAddForm(false);
    toast.success('Evidence added to vault!');
  };

  const typeIcons: Record<string, React.ReactNode> = {
    screenshot: <Monitor className="w-4 h-4" />,
    report: <FileText className="w-4 h-4" />,
    pcap: <Wifi className="w-4 h-4" />,
    notes: <FileCode className="w-4 h-4" />,
    log: <ClipboardList className="w-4 h-4" />,
    command: <Terminal className="w-4 h-4" />,
    finding: <Search className="w-4 h-4" />,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Evidence Vault</h2>
          <p className="text-muted-foreground text-sm">Store and organize your findings, screenshots, and reports</p>
        </div>
        <Button onClick={() => setShowAddForm(!showAddForm)} className="bg-emerald-600 hover:bg-emerald-500">
          {showAddForm ? <X className="w-4 h-4 mr-1" /> : <Plus className="w-4 h-4 mr-1" />}
          {showAddForm ? 'Cancel' : 'Add Evidence'}
        </Button>
      </div>

      {showAddForm && (
        <Card>
          <CardContent className="p-4 space-y-3">
            <div className="flex gap-2">
              {['notes', 'command', 'finding', 'screenshot', 'report', 'pcap', 'log'].map(type => (
                <Button
                  key={type}
                  variant={newEvidence.type === type ? 'default' : 'outline'}
                  size="sm"
                  className="text-xs"
                  onClick={() => setNewEvidence({...newEvidence, type})}
                >
                  {type}
                </Button>
              ))}
            </div>
            <Input placeholder="Title" value={newEvidence.title} onChange={e => setNewEvidence({...newEvidence, title: e.target.value})} />
            <Textarea placeholder="Content" value={newEvidence.content} onChange={e => setNewEvidence({...newEvidence, content: e.target.value})} rows={4} />
            <Button onClick={handleAdd} size="sm" className="bg-emerald-600 hover:bg-emerald-500">
              Save Evidence
            </Button>
          </CardContent>
        </Card>
      )}

      {evidence.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <FolderOpen className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">Your vault is empty. Add evidence from your missions!</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {evidence.map((item) => (
            <Card key={item.id} className="hover:border-emerald-500/30 transition-colors">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-md bg-muted flex items-center justify-center text-muted-foreground">
                    {typeIcons[item.type] || <FileText className="w-4 h-4" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{item.title}</p>
                    <p className="text-[10px] text-muted-foreground">{item.type} • {item.createdAt}</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-3">{item.content}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

function Plus({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M5 12h14" /><path d="M12 5v14" />
    </svg>
  );
}

// ─── Portfolio View ──────────────────────────────────────────────────
function PortfolioView() {
  const { student, completedLevels, unlockedAchievements, submissions } = useAppStore();
  const [activeSection, setActiveSection] = useState('overview');

  const completedSet = new Set(completedLevels);
  const achievements = ACHIEVEMENTS.filter(a => unlockedAchievements.includes(a.id));

  const generateLinkedInPost = () => {
    const latestAchievement = achievements[achievements.length - 1];
    return `🎯 Cybersecurity Milestone Unlocked!\n\nI've ${latestAchievement ? `earned the "${latestAchievement.name}" achievement` : `completed ${completedLevels.length} challenges`} on CysecDon Testing Platform (CTP) — a comprehensive cybersecurity knowledge platform.\n\n${latestAchievement ? `🔑 Key Skills: ${latestAchievement.category}\n` : ''}📊 Progress: ${completedLevels.length}/1000 levels completed\n⚡ Current Rank: ${student.rank}\n\n#CyberSecurity #EthicalHacking #PenTesting #CTP #InfoSec #RedTeam`;
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Portfolio Builder</h2>
        <p className="text-muted-foreground text-sm">Auto-generate professional portfolio entries and share your progress</p>
      </div>

      <Tabs value={activeSection} onValueChange={setActiveSection}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="writeups">Writeups</TabsTrigger>
          <TabsTrigger value="cv">CV Bullets</TabsTrigger>
          <TabsTrigger value="social">Social Sharing</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-4 space-y-4">
          <Card>
            <CardContent className="p-6">
              <h3 className="font-bold text-lg mb-4">Professional Summary</h3>
              <div className="bg-muted/30 p-4 rounded-lg text-sm leading-relaxed">
                <p>{student.name} is a {student.rank}-ranked cybersecurity professional with demonstrated expertise across {completedLevels.length} hands-on challenges. Proficient in {SKILL_CATEGORIES.filter(s => (student.skills[s] || 0) > 10).join(', ')}. Experienced in penetration testing methodology, from reconnaissance through exploitation and reporting, with a focus on documenting findings and recommending remediations.</p>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Skills Validation</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {SKILL_CATEGORIES.map(skill => (
                  <div key={skill} className="flex items-center justify-between">
                    <span className="text-sm">{skill}</span>
                    <div className="flex items-center gap-2">
                      <Progress value={student.skills[skill] || 0} className="w-24 h-2" />
                      <span className="text-xs text-muted-foreground w-10">{student.skills[skill] || 0}%</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Achievements</CardTitle>
              </CardHeader>
              <CardContent>
                {achievements.length === 0 ? (
                  <p className="text-sm text-muted-foreground">Complete more levels to earn achievements</p>
                ) : (
                  <div className="space-y-2">
                    {achievements.map(a => (
                      <div key={a.id} className="flex items-center gap-2 p-2 rounded bg-muted/30">
                        <span className="text-lg">{a.icon}</span>
                        <div>
                          <p className="text-sm font-medium">{a.name}</p>
                          <p className="text-xs text-muted-foreground">{a.category}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="writeups" className="mt-4">
          <Card>
            <CardContent className="p-6">
              <h3 className="font-bold text-lg mb-4">Technical Writeups</h3>
              {submissions.length === 0 ? (
                <p className="text-sm text-muted-foreground">Submit documentation for challenges to generate writeups</p>
              ) : (
                <div className="space-y-4">
                  {submissions.slice(-5).reverse().map((sub) => (
                    <div key={sub.id} className="p-4 rounded-lg border border-border">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-sm">Level {sub.levelId} Writeup</h4>
                        <Badge variant="outline" className="text-xs">{sub.isCorrect ? 'Verified' : 'Draft'}</Badge>
                      </div>
                      {sub.commandsUsed && <p className="text-xs text-muted-foreground mb-1"><strong>Commands:</strong> {sub.commandsUsed}</p>}
                      {sub.findings && <p className="text-xs text-muted-foreground mb-1"><strong>Findings:</strong> {sub.findings}</p>}
                      {sub.analysis && <p className="text-xs text-muted-foreground"><strong>Analysis:</strong> {sub.analysis}</p>}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="cv" className="mt-4">
          <Card>
            <CardContent className="p-6">
              <h3 className="font-bold text-lg mb-4">CV Bullet Points</h3>
              <div className="space-y-3">
                {[
                  `Completed ${completedLevels.length} progressive cybersecurity challenges across networking, reconnaissance, enumeration, web security, exploitation, and social engineering domains`,
                  `Demonstrated proficiency in penetration testing methodology from initial reconnaissance through exploitation, documentation, and remediation`,
                  `Earned ${achievements.length} professional certifications including ${achievements.map(a => a.name).join(', ') || 'pending achievements'}`,
                  `Authored ${submissions.length} detailed technical documentation reports including commands, findings, analysis, and remediation recommendations`,
                  `Achieved ${student.rank} rank on CysecDon Testing Platform (CTP) with ${student.xp} XP across diverse skill domains`,
                ].map((bullet, i) => (
                  <div key={i} className="flex items-start gap-2 p-3 rounded-lg bg-muted/30">
                    <Briefcase className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <p className="text-sm">{bullet}</p>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="mt-4 gap-1" onClick={() => { navigator.clipboard.writeText(`${student.name} - CV Bullet Points\n\n` + [completedLevels.length, achievements.length, submissions.length].join(', ')); toast.success('Copied to clipboard!'); }}>
                <Copy className="w-4 h-4" /> Copy All
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="social" className="mt-4 space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Share2 className="w-4 h-4" /> LinkedIn Post
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea value={generateLinkedInPost()} readOnly rows={8} className="text-sm" />
              <Button variant="outline" size="sm" className="mt-2 gap-1" onClick={() => { navigator.clipboard.writeText(generateLinkedInPost()); toast.success('Copied LinkedIn post!'); }}>
                <Copy className="w-3 h-3" /> Copy
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Share2 className="w-4 h-4" /> X/Twitter Post
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                readOnly
                value={`🚀 Cybersecurity Update: Reached Level ${completedLevels.length} on @CysecDonCTP! Current rank: ${student.rank}. ${achievements.length > 0 ? `Latest achievement: ${achievements[achievements.length - 1].name}` : ''} #CyberSecurity #EthicalHacking #CTP`}
                rows={3}
                className="text-sm"
              />
              <Button variant="outline" size="sm" className="mt-2 gap-1" onClick={() => toast.success('Copied X post!')}>
                <Copy className="w-3 h-3" /> Copy
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Fix the TabsTrigger issue
function TsTrigger(props: React.ComponentProps<typeof TabsTrigger>) {
  return <TabsTrigger {...props} />;
}

// ─── Certificates View ───────────────────────────────────────────────
function CertificatesView() {
  const { certificates, student, completedLevels, addCertificate } = useAppStore();

  const generateCert = (type: string, title: string) => {
    const code = `CYSEC-${Date.now().toString(36).toUpperCase()}`;
    addCertificate({
      id: `cert-${Date.now()}`,
      type,
      title,
      description: `This certifies that ${student.name} has successfully demonstrated proficiency in ${title}.`,
      verificationCode: code,
      issuedAt: new Date().toISOString(),
    });
    toast.success('Certificate generated!');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Certificates</h2>
        <p className="text-muted-foreground text-sm">Earn and generate professional certifications</p>
      </div>

      {/* Available Certificates */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ACHIEVEMENTS.map(achievement => {
          const earned = completedLevels.length >= achievement.levelRequirement;
          const hasCert = certificates.some(c => c.title === achievement.name);
          return (
            <Card key={achievement.id} className={`${earned ? 'border-emerald-500/30' : 'opacity-60'}`}>
              <CardContent className="p-5">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center text-2xl" style={{ backgroundColor: `${achievement.badgeColor}20` }}>
                    {achievement.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-sm">{achievement.name}</h3>
                    <p className="text-xs text-muted-foreground">Level {achievement.levelRequirement} Required</p>
                  </div>
                </div>
                {earned && !hasCert && (
                  <Button size="sm" className="bg-emerald-600 hover:bg-emerald-500 w-full" onClick={() => generateCert(achievement.category, achievement.name)}>
                    <Award className="w-4 h-4 mr-1" /> Generate Certificate
                  </Button>
                )}
                {hasCert && (
                  <Badge className="bg-emerald-500/20 text-emerald-400 w-full justify-center">
                    <Check className="w-3 h-3 mr-1" /> Certificate Issued
                  </Badge>
                )}
                {!earned && (
                  <p className="text-xs text-center text-muted-foreground py-2">
                    Complete {achievement.levelRequirement - completedLevels.length} more levels
                  </p>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Issued Certificates */}
      {certificates.length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Issued Certificates</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {certificates.map(cert => (
                <div key={cert.id} className="p-4 rounded-lg border border-emerald-500/20 bg-gradient-to-r from-card via-emerald-950/10 to-card">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">{cert.title}</h4>
                      <p className="text-xs text-muted-foreground">{cert.description}</p>
                      <p className="text-xs text-muted-foreground mt-1">Issued: {new Date(cert.issuedAt).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <Badge variant="outline" className="text-xs font-mono">{cert.verificationCode}</Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

// ─── Instructor Dashboard View ───────────────────────────────────────
function InstructorDashboardView() {
  const { student, completedLevels, submissions } = useAppStore();

  // Simulated student data for instructor view
  const mockStudents = useMemo(() => [
    { name: 'Agent Cipher', level: student.currentLevel, xp: student.xp, accuracy: 92, docs: student.totalDocumentationSubmitted, status: 'Active' },
    { name: 'ShadowByte', level: 847, xp: 45200, accuracy: 88, docs: 640, status: 'Active' },
    { name: 'NetPhantom', level: 523, xp: 28900, accuracy: 76, docs: 380, status: 'Active' },
    { name: 'RootAccess', level: 312, xp: 15600, accuracy: 84, docs: 245, status: 'Active' },
    { name: 'ZeroDayHunter', level: 189, xp: 8900, accuracy: 71, docs: 130, status: 'Idle' },
    { name: 'ByteCrusher', level: 456, xp: 22100, accuracy: 79, docs: 310, status: 'Active' },
    { name: 'CipherStorm', level: 678, xp: 35800, accuracy: 85, docs: 520, status: 'Active' },
    { name: 'PacketWraith', level: 234, xp: 11200, accuracy: 67, docs: 170, status: 'Idle' },
  ], [student]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Instructor Dashboard</h2>
        <p className="text-muted-foreground text-sm">Monitor student progress, review submissions, and manage challenges</p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Students', value: '8', icon: Users, color: 'text-emerald-500' },
          { label: 'Active Now', value: '6', icon: Activity, color: 'text-cyan-500' },
          { label: 'Avg. Completion', value: '42%', icon: Target, color: 'text-amber-500' },
          { label: 'Submissions', value: submissions.length.toString(), icon: FileText, color: 'text-purple-500' },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-4">
              <stat.icon className={`w-5 h-5 ${stat.color} mb-2`} />
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Skill Heatmap */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Skill Heatmap</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr>
                  <th className="text-left p-2 text-xs text-muted-foreground">Student</th>
                  {SKILL_CATEGORIES.map(s => (
                    <th key={s} className="p-2 text-xs text-muted-foreground text-center">{s.slice(0, 8)}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {mockStudents.map((s, i) => (
                  <tr key={s.name} className="border-t border-border/50">
                    <td className="p-2 font-medium text-xs">{s.name}</td>
                    {SKILL_CATEGORIES.map((_, j) => {
                      const val = Math.floor(Math.random() * 80 + 10);
                      const color = val > 70 ? 'bg-emerald-500/30' : val > 40 ? 'bg-amber-500/30' : 'bg-red-500/30';
                      return (
                        <td key={j} className="p-1">
                          <div className={`h-8 rounded ${color} flex items-center justify-center text-xs font-medium`}>
                            {val}%
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Student Progress Table */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Student Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-3 text-xs text-muted-foreground">Name</th>
                  <th className="text-left p-3 text-xs text-muted-foreground">Level</th>
                  <th className="text-left p-3 text-xs text-muted-foreground">XP</th>
                  <th className="text-left p-3 text-xs text-muted-foreground">Accuracy</th>
                  <th className="text-left p-3 text-xs text-muted-foreground">Docs</th>
                  <th className="text-left p-3 text-xs text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {mockStudents.map(s => (
                  <tr key={s.name} className="border-b border-border/50 hover:bg-muted/20">
                    <td className="p-3 font-medium text-xs">{s.name}</td>
                    <td className="p-3 text-xs">{s.level}/1000</td>
                    <td className="p-3 text-xs">{s.xp.toLocaleString()}</td>
                    <td className="p-3">
                      <div className="flex items-center gap-1">
                        <Progress value={s.accuracy} className="w-16 h-1.5" />
                        <span className="text-xs">{s.accuracy}%</span>
                      </div>
                    </td>
                    <td className="p-3 text-xs">{s.docs}</td>
                    <td className="p-3">
                      <Badge variant="outline" className={`text-[10px] ${s.status === 'Active' ? 'text-emerald-400 border-emerald-500/30' : 'text-amber-400 border-amber-500/30'}`}>
                        {s.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="cursor-pointer hover:border-emerald-500/30 transition-colors">
          <CardContent className="p-4 text-center">
            <Plus className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
            <p className="font-medium text-sm">Create Challenge</p>
            <p className="text-xs text-muted-foreground">Add new custom challenges</p>
          </CardContent>
        </Card>
        <Card className="cursor-pointer hover:border-amber-500/30 transition-colors">
          <CardContent className="p-4 text-center">
            <ClipboardList className="w-8 h-8 text-amber-500 mx-auto mb-2" />
            <p className="font-medium text-sm">Review Submissions</p>
            <p className="text-xs text-muted-foreground">Grade and review student work</p>
          </CardContent>
        </Card>
        <Card className="cursor-pointer hover:border-purple-500/30 transition-colors">
          <CardContent className="p-4 text-center">
            <KeyRound className="w-8 h-8 text-purple-500 mx-auto mb-2" />
            <p className="font-medium text-sm">Custom Flags</p>
            <p className="text-xs text-muted-foreground">Add custom flags and bonus points</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────
export default function Home() {
  const { activeView, sidebarCollapsed } = useAppStore();

  const renderView = () => {
    switch (activeView) {
      case 'dashboard': return <DashboardView />;
      case 'missions': return <MissionsView />;
      case 'mission-detail': return <MissionDetailView />;
      case 'profile': return <ProfileView />;
      case 'achievements': return <AchievementsView />;
      case 'leaderboard': return <LeaderboardView />;
      case 'tutor': return <AITutorView />;
      case 'vault': return <EvidenceVaultView />;
      case 'portfolio': return <PortfolioView />;
      case 'certificates': return <CertificatesView />;
      case 'instructor': return <InstructorDashboardView />;
      default: return <DashboardView />;
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main
        className="flex-1 transition-all duration-200"
        style={{ marginLeft: sidebarCollapsed ? 72 : 260 }}
      >
        <div className="p-4 md:p-6 max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              {renderView()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
