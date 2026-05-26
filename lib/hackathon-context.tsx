"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";

export interface Team {
  id: string;
  name: string;
}

export interface Criterion {
  id: string;
  name: string;
  minScore: number;
  maxScore: number;
}

export interface Judge {
  id: string;
  name: string;
}

export interface Score {
  id: string;
  teamId: string;
  judgeName: string;
  scores: Record<string, number>;
  notes: string;
  timestamp: number;
}

interface HackathonContextType {
  teams: Team[];
  criteria: Criterion[];
  judges: Judge[];
  scores: Score[];
  addTeam: (name: string) => void;
  updateTeam: (id: string, name: string) => void;
  deleteTeam: (id: string) => void;
  addCriterion: (criterion: Omit<Criterion, "id">) => void;
  updateCriterion: (id: string, criterion: Partial<Criterion>) => void;
  deleteCriterion: (id: string) => void;
  addJudge: (name: string) => void;
  updateJudge: (id: string, name: string) => void;
  deleteJudge: (id: string) => void;
  addScore: (score: Omit<Score, "id" | "timestamp">) => void;
  getTeamScores: (teamId: string) => Score[];
  getTeamAverageScore: (teamId: string) => number;
  getTeamCriterionAverage: (teamId: string, criterionId: string) => number;
  getLeaderboard: () => Array<{
    team: Team;
    averageScore: number;
    scoreCount: number;
  }>;
}

const HackathonContext = createContext<HackathonContextType | null>(null);

const generateId = () => Math.random().toString(36).substring(2, 9);

const defaultCriteria: Criterion[] = [
  { id: "tech", name: "Technical Quality", minScore: 1, maxScore: 10 },
  { id: "innovation", name: "Innovation", minScore: 1, maxScore: 10 },
  { id: "business", name: "Business Value", minScore: 1, maxScore: 10 },
];

export function HackathonProvider({ children }: { children: ReactNode }) {
  const [teams, setTeams] = useState<Team[]>([]);
  const [criteria, setCriteria] = useState<Criterion[]>(defaultCriteria);
  const [judges, setJudges] = useState<Judge[]>([]);
  const [scores, setScores] = useState<Score[]>([]);

  const addTeam = useCallback((name: string) => {
    setTeams((prev) => [...prev, { id: generateId(), name }]);
  }, []);

  const updateTeam = useCallback((id: string, name: string) => {
    setTeams((prev) => prev.map((t) => (t.id === id ? { ...t, name } : t)));
  }, []);

  const deleteTeam = useCallback((id: string) => {
    setTeams((prev) => prev.filter((t) => t.id !== id));
    setScores((prev) => prev.filter((s) => s.teamId !== id));
  }, []);

  const addCriterion = useCallback((criterion: Omit<Criterion, "id">) => {
    setCriteria((prev) => [...prev, { ...criterion, id: generateId() }]);
  }, []);

  const updateCriterion = useCallback(
    (id: string, criterion: Partial<Criterion>) => {
      setCriteria((prev) =>
        prev.map((c) => (c.id === id ? { ...c, ...criterion } : c))
      );
    },
    []
  );

  const deleteCriterion = useCallback((id: string) => {
    setCriteria((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const addJudge = useCallback((name: string) => {
    setJudges((prev) => [...prev, { id: generateId(), name }]);
  }, []);

  const updateJudge = useCallback((id: string, name: string) => {
    setJudges((prev) => prev.map((j) => (j.id === id ? { ...j, name } : j)));
  }, []);

  const deleteJudge = useCallback((id: string) => {
    setJudges((prev) => prev.filter((j) => j.id !== id));
  }, []);

  const addScore = useCallback((score: Omit<Score, "id" | "timestamp">) => {
    setScores((prev) => [
      ...prev,
      { ...score, id: generateId(), timestamp: Date.now() },
    ]);
  }, []);

  const getTeamScores = useCallback(
    (teamId: string) => {
      return scores.filter((s) => s.teamId === teamId);
    },
    [scores]
  );

  const getTeamAverageScore = useCallback(
    (teamId: string) => {
      const teamScores = scores.filter((s) => s.teamId === teamId);
      if (teamScores.length === 0) return 0;

      const totalScore = teamScores.reduce((sum, score) => {
        const scoreValues = Object.values(score.scores);
        return (
          sum + scoreValues.reduce((acc, val) => acc + val, 0) / scoreValues.length
        );
      }, 0);

      return totalScore / teamScores.length;
    },
    [scores]
  );

  const getTeamCriterionAverage = useCallback(
    (teamId: string, criterionId: string) => {
      const teamScores = scores.filter((s) => s.teamId === teamId);
      if (teamScores.length === 0) return 0;

      const total = teamScores.reduce((sum, score) => {
        return sum + (score.scores[criterionId] || 0);
      }, 0);

      return total / teamScores.length;
    },
    [scores]
  );

  const getLeaderboard = useCallback(() => {
    return teams
      .map((team) => ({
        team,
        averageScore: getTeamAverageScore(team.id),
        scoreCount: scores.filter((s) => s.teamId === team.id).length,
      }))
      .sort((a, b) => b.averageScore - a.averageScore);
  }, [teams, scores, getTeamAverageScore]);

  return (
    <HackathonContext.Provider
      value={{
        teams,
        criteria,
        judges,
        scores,
        addTeam,
        updateTeam,
        deleteTeam,
        addCriterion,
        updateCriterion,
        deleteCriterion,
        addJudge,
        updateJudge,
        deleteJudge,
        addScore,
        getTeamScores,
        getTeamAverageScore,
        getTeamCriterionAverage,
        getLeaderboard,
      }}
    >
      {children}
    </HackathonContext.Provider>
  );
}

export function useHackathon() {
  const context = useContext(HackathonContext);
  if (!context) {
    throw new Error("useHackathon must be used within a HackathonProvider");
  }
  return context;
}
