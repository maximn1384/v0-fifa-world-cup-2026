"use client";

import { useState } from "react";
import { useHackathon } from "@/lib/hackathon-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Pencil, Trash2, Plus, Check, X } from "lucide-react";

export function SettingsScreen() {
  const {
    teams,
    criteria,
    judges,
    addTeam,
    updateTeam,
    deleteTeam,
    addCriterion,
    updateCriterion,
    deleteCriterion,
    addJudge,
    updateJudge,
    deleteJudge,
  } = useHackathon();

  const [newTeamName, setNewTeamName] = useState("");
  const [editingTeamId, setEditingTeamId] = useState<string | null>(null);
  const [editingTeamName, setEditingTeamName] = useState("");

  const [newCriterionName, setNewCriterionName] = useState("");
  const [newCriterionMin, setNewCriterionMin] = useState("1");
  const [newCriterionMax, setNewCriterionMax] = useState("10");
  const [editingCriterionId, setEditingCriterionId] = useState<string | null>(
    null
  );
  const [editingCriterion, setEditingCriterion] = useState({
    name: "",
    minScore: 1,
    maxScore: 10,
  });

  const [newJudgeName, setNewJudgeName] = useState("");
  const [editingJudgeId, setEditingJudgeId] = useState<string | null>(null);
  const [editingJudgeName, setEditingJudgeName] = useState("");

  const handleAddTeam = () => {
    if (newTeamName.trim()) {
      addTeam(newTeamName.trim());
      setNewTeamName("");
    }
  };

  const handleUpdateTeam = () => {
    if (editingTeamId && editingTeamName.trim()) {
      updateTeam(editingTeamId, editingTeamName.trim());
      setEditingTeamId(null);
      setEditingTeamName("");
    }
  };

  const handleAddCriterion = () => {
    if (newCriterionName.trim()) {
      addCriterion({
        name: newCriterionName.trim(),
        minScore: parseInt(newCriterionMin) || 1,
        maxScore: parseInt(newCriterionMax) || 10,
      });
      setNewCriterionName("");
      setNewCriterionMin("1");
      setNewCriterionMax("10");
    }
  };

  const handleUpdateCriterion = () => {
    if (editingCriterionId && editingCriterion.name.trim()) {
      updateCriterion(editingCriterionId, editingCriterion);
      setEditingCriterionId(null);
      setEditingCriterion({ name: "", minScore: 1, maxScore: 10 });
    }
  };

  const handleAddJudge = () => {
    if (newJudgeName.trim()) {
      addJudge(newJudgeName.trim());
      setNewJudgeName("");
    }
  };

  const handleUpdateJudge = () => {
    if (editingJudgeId && editingJudgeName.trim()) {
      updateJudge(editingJudgeId, editingJudgeName.trim());
      setEditingJudgeId(null);
      setEditingJudgeName("");
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-primary">Teams</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="Enter team name..."
              value={newTeamName}
              onChange={(e) => setNewTeamName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAddTeam()}
              className="flex-1"
            />
            <Button onClick={handleAddTeam} className="bg-secondary hover:bg-secondary/90">
              <Plus className="mr-1 size-4" />
              Add Team
            </Button>
          </div>

          <div className="space-y-2">
            {teams.length === 0 ? (
              <p className="text-muted-foreground py-4 text-center text-sm">
                No teams added yet. Add your first team above.
              </p>
            ) : (
              teams.map((team) => (
                <div
                  key={team.id}
                  className="bg-muted/50 flex items-center justify-between rounded-lg p-3"
                >
                  {editingTeamId === team.id ? (
                    <div className="flex flex-1 items-center gap-2">
                      <Input
                        value={editingTeamName}
                        onChange={(e) => setEditingTeamName(e.target.value)}
                        onKeyDown={(e) =>
                          e.key === "Enter" && handleUpdateTeam()
                        }
                        className="flex-1"
                        autoFocus
                      />
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={handleUpdateTeam}
                        className="text-secondary"
                      >
                        <Check className="size-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => setEditingTeamId(null)}
                      >
                        <X className="size-4" />
                      </Button>
                    </div>
                  ) : (
                    <>
                      <span className="font-medium">{team.name}</span>
                      <div className="flex gap-1">
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => {
                            setEditingTeamId(team.id);
                            setEditingTeamName(team.name);
                          }}
                        >
                          <Pencil className="size-4" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => deleteTeam(team.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    </>
                  )}
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-primary">Judges</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="Enter judge name..."
              value={newJudgeName}
              onChange={(e) => setNewJudgeName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAddJudge()}
              className="flex-1"
            />
            <Button onClick={handleAddJudge} className="bg-secondary hover:bg-secondary/90">
              <Plus className="mr-1 size-4" />
              Add Judge
            </Button>
          </div>

          <div className="space-y-2">
            {judges.length === 0 ? (
              <p className="text-muted-foreground py-4 text-center text-sm">
                No judges added yet. Add your first judge above.
              </p>
            ) : (
              judges.map((judge) => (
                <div
                  key={judge.id}
                  className="bg-muted/50 flex items-center justify-between rounded-lg p-3"
                >
                  {editingJudgeId === judge.id ? (
                    <div className="flex flex-1 items-center gap-2">
                      <Input
                        value={editingJudgeName}
                        onChange={(e) => setEditingJudgeName(e.target.value)}
                        onKeyDown={(e) =>
                          e.key === "Enter" && handleUpdateJudge()
                        }
                        className="flex-1"
                        autoFocus
                      />
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={handleUpdateJudge}
                        className="text-secondary"
                      >
                        <Check className="size-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => setEditingJudgeId(null)}
                      >
                        <X className="size-4" />
                      </Button>
                    </div>
                  ) : (
                    <>
                      <span className="font-medium">{judge.name}</span>
                      <div className="flex gap-1">
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => {
                            setEditingJudgeId(judge.id);
                            setEditingJudgeName(judge.name);
                          }}
                        >
                          <Pencil className="size-4" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => deleteJudge(judge.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    </>
                  )}
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-primary">Scoring Criteria</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
            <div className="md:col-span-2">
              <Label className="text-muted-foreground mb-1 text-xs">
                Criterion Name
              </Label>
              <Input
                placeholder="e.g., Feasibility"
                value={newCriterionName}
                onChange={(e) => setNewCriterionName(e.target.value)}
              />
            </div>
            <div>
              <Label className="text-muted-foreground mb-1 text-xs">
                Min Score
              </Label>
              <Input
                type="number"
                value={newCriterionMin}
                onChange={(e) => setNewCriterionMin(e.target.value)}
              />
            </div>
            <div>
              <Label className="text-muted-foreground mb-1 text-xs">
                Max Score
              </Label>
              <Input
                type="number"
                value={newCriterionMax}
                onChange={(e) => setNewCriterionMax(e.target.value)}
              />
            </div>
          </div>
          <Button onClick={handleAddCriterion} className="bg-secondary hover:bg-secondary/90">
            <Plus className="mr-1 size-4" />
            Add Criterion
          </Button>

          <div className="space-y-2">
            {criteria.map((criterion) => (
              <div
                key={criterion.id}
                className="bg-muted/50 flex flex-wrap items-center justify-between gap-2 rounded-lg p-3"
              >
                {editingCriterionId === criterion.id ? (
                  <div className="flex flex-1 flex-wrap items-center gap-2">
                    <Input
                      value={editingCriterion.name}
                      onChange={(e) =>
                        setEditingCriterion({
                          ...editingCriterion,
                          name: e.target.value,
                        })
                      }
                      className="min-w-[150px] flex-1"
                      autoFocus
                    />
                    <Input
                      type="number"
                      value={editingCriterion.minScore}
                      onChange={(e) =>
                        setEditingCriterion({
                          ...editingCriterion,
                          minScore: parseInt(e.target.value) || 1,
                        })
                      }
                      className="w-20"
                    />
                    <span className="text-muted-foreground">to</span>
                    <Input
                      type="number"
                      value={editingCriterion.maxScore}
                      onChange={(e) =>
                        setEditingCriterion({
                          ...editingCriterion,
                          maxScore: parseInt(e.target.value) || 10,
                        })
                      }
                      className="w-20"
                    />
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={handleUpdateCriterion}
                      className="text-secondary"
                    >
                      <Check className="size-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => setEditingCriterionId(null)}
                    >
                      <X className="size-4" />
                    </Button>
                  </div>
                ) : (
                  <>
                    <div>
                      <span className="font-medium">{criterion.name}</span>
                      <span className="text-muted-foreground ml-2 text-sm">
                        ({criterion.minScore} - {criterion.maxScore})
                      </span>
                    </div>
                    <div className="flex gap-1">
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => {
                          setEditingCriterionId(criterion.id);
                          setEditingCriterion({
                            name: criterion.name,
                            minScore: criterion.minScore,
                            maxScore: criterion.maxScore,
                          });
                        }}
                      >
                        <Pencil className="size-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => deleteCriterion(criterion.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
