"use client";

import { useState } from "react";
import { useHackathon } from "@/lib/hackathon-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Check, RotateCcw } from "lucide-react";

export function ScoreEntryScreen() {
  const { teams, criteria, judges, addScore } = useHackathon();

  const [selectedJudgeId, setSelectedJudgeId] = useState("");
  const [selectedTeamId, setSelectedTeamId] = useState("");
  const [scores, setScores] = useState<Record<string, number>>({});
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const selectedTeam = teams.find((t) => t.id === selectedTeamId);
  const selectedJudge = judges.find((j) => j.id === selectedJudgeId);

  const totalScore =
    criteria.length > 0
      ? criteria.reduce((sum, c) => sum + (scores[c.id] || c.minScore), 0) /
        criteria.length
      : 0;

  const handleScoreChange = (criterionId: string, value: number) => {
    setScores((prev) => ({ ...prev, [criterionId]: value }));
  };

  const handleSubmit = () => {
    if (!selectedJudgeId || !selectedTeamId) return;

    const finalScores: Record<string, number> = {};
    criteria.forEach((c) => {
      finalScores[c.id] = scores[c.id] ?? c.minScore;
    });

    addScore({
      teamId: selectedTeamId,
      judgeName: selectedJudge?.name || "",
      scores: finalScores,
      notes: notes.trim(),
    });

    setSubmitted(true);
  };

  const handleReset = () => {
    setSelectedTeamId("");
    setScores({});
    setNotes("");
    setSubmitted(false);
  };

  if (judges.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-muted-foreground">
            No judges available. Please add judges in the Settings tab first.
          </p>
        </CardContent>
      </Card>
    );
  }

  if (teams.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-muted-foreground">
            No teams available. Please add teams in the Settings tab first.
          </p>
        </CardContent>
      </Card>
    );
  }

  if (submitted) {
    return (
      <Card className="border-secondary">
        <CardContent className="space-y-6 py-12 text-center">
          <div className="bg-secondary mx-auto flex size-16 items-center justify-center rounded-full">
            <Check className="text-secondary-foreground size-8" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">Score Recorded!</h2>
            <p className="text-muted-foreground mt-2">
              Successfully submitted scores for{" "}
              <span className="font-semibold">{selectedTeam?.name}</span>
            </p>
          </div>
          <Button onClick={handleReset} size="lg" className="bg-primary">
            <RotateCcw className="mr-2 size-4" />
            Score Another Team
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-primary">Select Judge</CardTitle>
        </CardHeader>
        <CardContent>
          <Select value={selectedJudgeId} onValueChange={setSelectedJudgeId}>
            <SelectTrigger className="h-12 text-lg">
              <SelectValue placeholder="Choose your name..." />
            </SelectTrigger>
            <SelectContent>
              {judges.map((judge) => (
                <SelectItem key={judge.id} value={judge.id} className="text-lg">
                  {judge.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-primary">Select Team</CardTitle>
        </CardHeader>
        <CardContent>
          <Select value={selectedTeamId} onValueChange={setSelectedTeamId}>
            <SelectTrigger className="h-12 text-lg">
              <SelectValue placeholder="Choose a team to score..." />
            </SelectTrigger>
            <SelectContent>
              {teams.map((team) => (
                <SelectItem key={team.id} value={team.id} className="text-lg">
                  {team.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {selectedTeamId && (
        <>
          <Card>
            <CardHeader>
              <CardTitle className="text-primary">
                Scoring: {selectedTeam?.name}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-8">
              {criteria.map((criterion) => {
                const value = scores[criterion.id] ?? criterion.minScore;
                return (
                  <div key={criterion.id} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label className="text-base font-medium">
                        {criterion.name}
                      </Label>
                      <span className="text-primary bg-primary/10 min-w-[3rem] rounded-lg px-3 py-1 text-center text-2xl font-bold">
                        {value}
                      </span>
                    </div>
                    <Slider
                      value={[value]}
                      onValueChange={([v]) =>
                        handleScoreChange(criterion.id, v)
                      }
                      min={criterion.minScore}
                      max={criterion.maxScore}
                      step={1}
                      className="py-2"
                    />
                    <div className="text-muted-foreground flex justify-between text-xs">
                      <span>{criterion.minScore}</span>
                      <span>{criterion.maxScore}</span>
                    </div>
                  </div>
                );
              })}

              <div className="space-y-2">
                <Label>Notes (optional)</Label>
                <Textarea
                  placeholder="Add any comments about this team..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary bg-primary/5">
            <CardContent className="py-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Average Score</p>
                  <p className="text-primary text-4xl font-bold">
                    {totalScore.toFixed(1)}
                  </p>
                </div>
                <Button
                  size="lg"
                  onClick={handleSubmit}
                  disabled={!selectedJudgeId}
                  className="bg-accent hover:bg-accent/90 h-14 px-8 text-lg"
                >
                  <Check className="mr-2 size-5" />
                  Submit Score
                </Button>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
