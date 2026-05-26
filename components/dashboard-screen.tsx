"use client";

import { useHackathon } from "@/lib/hackathon-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Trophy, Medal, Award } from "lucide-react";
import {
  Bar,
  BarChart,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Cell,
  Tooltip,
} from "recharts";

export function DashboardScreen() {
  const { teams, criteria, getLeaderboard, getTeamCriterionAverage } =
    useHackathon();

  const leaderboard = getLeaderboard();

  const chartData = leaderboard.slice(0, 10).map((entry) => ({
    name:
      entry.team.name.length > 12
        ? entry.team.name.substring(0, 12) + "..."
        : entry.team.name,
    score: parseFloat(entry.averageScore.toFixed(2)),
  }));

  const getRankIcon = (index: number) => {
    if (index === 0)
      return <Trophy className="size-6 text-yellow-500" />;
    if (index === 1)
      return <Medal className="size-6 text-gray-400" />;
    if (index === 2)
      return <Award className="size-6 text-amber-600" />;
    return (
      <span className="text-muted-foreground flex size-6 items-center justify-center font-bold">
        {index + 1}
      </span>
    );
  };

  const barColors = [
    "var(--color-chart-1)",
    "var(--color-chart-2)",
    "var(--color-chart-3)",
    "var(--color-chart-4)",
    "var(--color-chart-5)",
  ];

  if (teams.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <Trophy className="text-muted-foreground mx-auto mb-4 size-12" />
          <p className="text-muted-foreground">
            No teams available. Add teams in the Settings tab to see the
            leaderboard.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-primary flex items-center gap-2">
            <Trophy className="size-5" />
            Live Leaderboard
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-16">Rank</TableHead>
                <TableHead>Team</TableHead>
                <TableHead className="text-center">Scores</TableHead>
                <TableHead className="text-right">Average</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leaderboard.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={4}
                    className="text-muted-foreground py-8 text-center"
                  >
                    No scores submitted yet
                  </TableCell>
                </TableRow>
              ) : (
                leaderboard.map((entry, index) => (
                  <TableRow
                    key={entry.team.id}
                    className={
                      index === 0
                        ? "bg-yellow-50 dark:bg-yellow-950/20"
                        : index === 1
                          ? "bg-gray-50 dark:bg-gray-800/20"
                          : index === 2
                            ? "bg-amber-50 dark:bg-amber-950/20"
                            : ""
                    }
                  >
                    <TableCell>{getRankIcon(index)}</TableCell>
                    <TableCell className="font-medium">
                      {entry.team.name}
                    </TableCell>
                    <TableCell className="text-center">
                      {entry.scoreCount}
                    </TableCell>
                    <TableCell className="text-right">
                      <span
                        className={`font-bold ${
                          index === 0
                            ? "text-yellow-600"
                            : index === 1
                              ? "text-gray-500"
                              : index === 2
                                ? "text-amber-600"
                                : "text-primary"
                        }`}
                      >
                        {entry.averageScore.toFixed(2)}
                      </span>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {chartData.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-primary">Score Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} layout="vertical">
                  <XAxis type="number" domain={[0, 10]} />
                  <YAxis
                    dataKey="name"
                    type="category"
                    width={100}
                    tick={{ fontSize: 12 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="score" radius={[0, 4, 4, 0]}>
                    {chartData.map((_, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={barColors[index % barColors.length]}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      )}

      {leaderboard.length > 0 && criteria.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-primary">Breakdown by Criteria</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Team</TableHead>
                    {criteria.map((c) => (
                      <TableHead key={c.id} className="text-center">
                        {c.name}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {leaderboard.slice(0, 10).map((entry) => (
                    <TableRow key={entry.team.id}>
                      <TableCell className="font-medium">
                        {entry.team.name}
                      </TableCell>
                      {criteria.map((c) => {
                        const avg = getTeamCriterionAverage(entry.team.id, c.id);
                        return (
                          <TableCell key={c.id} className="text-center">
                            {entry.scoreCount > 0 ? avg.toFixed(1) : "-"}
                          </TableCell>
                        );
                      })}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
