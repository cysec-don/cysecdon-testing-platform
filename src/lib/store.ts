'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  generateLevels,
  getRankForXP,
  getNextRank,
  PHASES,
  ACHIEVEMENTS,
  LevelData,
  StudentProfile,
  SubmissionData,
  EvidenceData,
  JournalEntryData,
  CertificateData,
} from './data';

interface AppState {
  activeView: string;
  selectedLevelId: number | null;
  sidebarCollapsed: boolean;
  student: StudentProfile;
  levels: LevelData[];
  submissions: SubmissionData[];
  unlockedAchievements: string[];
  evidence: EvidenceData[];
  journalEntries: JournalEntryData[];
  certificates: CertificateData[];
  completedLevels: number[];

  setActiveView: (view: string) => void;
  setSelectedLevel: (id: number | null) => void;
  toggleSidebar: () => void;
  submitFlag: (levelId: number, flag: string) => boolean;
  addXP: (amount: number) => void;
  updateStudentProfile: (updates: Partial<StudentProfile>) => void;
  addSubmission: (submission: SubmissionData) => void;
  unlockAchievement: (achievementId: string) => void;
  addEvidence: (evidence: EvidenceData) => void;
  addJournalEntry: (entry: JournalEntryData) => void;
  addCertificate: (cert: CertificateData) => void;
  completeLevel: (levelId: number) => void;
  getLevel: (id: number) => LevelData | undefined;
  resetProgress: () => void;
}

const defaultStudent: StudentProfile = {
  name: 'Agent Cipher',
  email: 'cipher@ctp.com',
  studentId: 'CYSEC-2024-0001',
  cohort: 'Alpha-1',
  country: 'Nigeria',
  school: 'CysecDon Testing Platform (CTP)',
  avatar: '',
  currentLevel: 1,
  xp: 0,
  rank: 'Recruit',
  bio: 'Aspiring ethical hacker on a mission to master cybersecurity from the ground up.',
  role: 'student',
  totalChallengesCompleted: 0,
  totalDocumentationSubmitted: 0,
  totalReflectionsWritten: 0,
  averageAccuracy: 0,
  totalTimeSpent: 0,
  streakDays: 0,
  lastActiveDate: new Date().toISOString().split('T')[0],
  skills: {
    Networking: 0,
    Reconnaissance: 0,
    Enumeration: 0,
    'Web Security': 0,
    Exploitation: 0,
    'Social Engineering': 0,
  },
};

const initialLevels = generateLevels();

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      activeView: 'dashboard',
      selectedLevelId: null,
      sidebarCollapsed: false,
      student: { ...defaultStudent },
      levels: initialLevels,
      submissions: [],
      unlockedAchievements: [],
      evidence: [],
      journalEntries: [],
      certificates: [],
      completedLevels: [],

      setActiveView: (view) => set({ activeView: view }),
      setSelectedLevel: (id) => set({ selectedLevelId: id }),

      toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),

      submitFlag: (levelId, flag) => {
        const state = get();
        const level = state.levels.find((l) => l.levelNumber === levelId);
        if (!level) return false;

        // Extract the inner value from CYSECDON{...} format for comparison
        const extractInner = (f: string) => {
          const trimmed = f.trim();
          const match = trimmed.match(/^CYSECDON\{(.+)\}$/i);
          return match ? match[1].trim().toUpperCase() : trimmed.toUpperCase();
        };
        const isCorrect = extractInner(flag) === extractInner(level.flag);
        if (isCorrect) {
          const xpEarned = level.xpReward;
          const newXP = state.student.xp + xpEarned;
          const newRank = getRankForXP(newXP);

          // Update skill progress
          const phase = PHASES.find((p) => p.id === level.phase);
          const skillName = phase
            ? phase.name === 'Networking Fundamentals'
              ? 'Networking'
              : phase.name === 'Reconnaissance'
              ? 'Reconnaissance'
              : phase.name === 'Enumeration'
              ? 'Enumeration'
              : phase.name === 'Web Application Security'
              ? 'Web Security'
              : phase.name === 'Exploitation'
              ? 'Exploitation'
              : phase.name === 'Social Engineering & Client-Side Attacks'
              ? 'Social Engineering'
              : 'Networking'
            : 'Networking';

          const newSkills = { ...state.student.skills };
          newSkills[skillName] = Math.min(100, (newSkills[skillName] || 0) + 1);

          const newCompleted = [...state.completedLevels, levelId];
          const newLevel = Math.max(state.student.currentLevel, levelId + 1);

          set({
            completedLevels: newCompleted,
            levels: state.levels.map((l) =>
              l.levelNumber === levelId ? { ...l, completed: true } : l
            ),
            student: {
              ...state.student,
              xp: newXP,
              rank: newRank,
              currentLevel: newLevel,
              totalChallengesCompleted: state.student.totalChallengesCompleted + 1,
              skills: newSkills,
              lastActiveDate: new Date().toISOString().split('T')[0],
            },
          });

          // Check achievements
          const newUnlocked = [...state.unlockedAchievements];
          for (const achievement of ACHIEVEMENTS) {
            if (
              levelId >= achievement.levelRequirement &&
              !newUnlocked.includes(achievement.id)
            ) {
              newUnlocked.push(achievement.id);
            }
          }
          if (newUnlocked.length > state.unlockedAchievements.length) {
            set({ unlockedAchievements: newUnlocked });
          }
        }
        return isCorrect;
      },

      addXP: (amount) =>
        set((state) => {
          const newXP = state.student.xp + amount;
          return {
            student: {
              ...state.student,
              xp: newXP,
              rank: getRankForXP(newXP),
            },
          };
        }),

      updateStudentProfile: (updates) =>
        set((state) => ({
          student: { ...state.student, ...updates },
        })),

      addSubmission: (submission) =>
        set((state) => ({
          submissions: [...state.submissions, submission],
          student: {
            ...state.student,
            totalDocumentationSubmitted: state.student.totalDocumentationSubmitted + 1,
          },
        })),

      unlockAchievement: (achievementId) =>
        set((state) => {
          if (state.unlockedAchievements.includes(achievementId)) return state;
          return { unlockedAchievements: [...state.unlockedAchievements, achievementId] };
        }),

      addEvidence: (evidence) =>
        set((state) => ({ evidence: [...state.evidence, evidence] })),

      addJournalEntry: (entry) =>
        set((state) => ({
          journalEntries: [...state.journalEntries, entry],
          student: {
            ...state.student,
            totalReflectionsWritten: state.student.totalReflectionsWritten + 1,
          },
        })),

      addCertificate: (cert) =>
        set((state) => ({ certificates: [...state.certificates, cert] })),

      completeLevel: (levelId) =>
        set((state) => {
          const newCompleted = [...state.completedLevels, levelId];
          return { completedLevels: newCompleted };
        }),

      getLevel: (id) => get().levels.find((l) => l.levelNumber === id),

      resetProgress: () =>
        set({
          student: { ...defaultStudent },
          levels: generateLevels(),
          submissions: [],
          unlockedAchievements: [],
          evidence: [],
          journalEntries: [],
          certificates: [],
          completedLevels: [],
          activeView: 'dashboard',
          selectedLevelId: null,
        }),
    }),
    {
      name: 'cysecdon-storage',
      partialize: (state) => ({
        student: state.student,
        completedLevels: state.completedLevels,
        submissions: state.submissions,
        unlockedAchievements: state.unlockedAchievements,
        evidence: state.evidence,
        journalEntries: state.journalEntries,
        certificates: state.certificates,
      }),
    }
  )
);
