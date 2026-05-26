"use client";

import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { HackathonProvider } from "@/lib/hackathon-context";
import { SettingsScreen } from "@/components/settings-screen";
import { ScoreEntryScreen } from "@/components/score-entry-screen";
import { DashboardScreen } from "@/components/dashboard-screen";
import { Settings, ClipboardEdit, BarChart3 } from "lucide-react";

export default function Page() {
  return (
    <HackathonProvider>
      <div className="relative min-h-screen">
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: "url(/images/background.png)" }}
        />

        <main className="relative mx-auto max-w-4xl px-4 py-6">
          <header className="mb-8 flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
            <Image
              src="/images/logo.png"
              alt="FIFA World Cup 2026"
              width={80}
              height={100}
              className="object-contain"
            />
            <div>
              <h1 className="text-primary text-balance text-2xl font-bold sm:text-3xl">
                Hackathon Judging System
              </h1>
              <p className="text-muted-foreground mt-1">
                Fast, simple scoring for your hackathon event
              </p>
            </div>
          </header>

          <Tabs defaultValue="score" className="w-full">
            <TabsList className="mb-6 grid h-auto w-full grid-cols-3 p-1">
              <TabsTrigger
                value="settings"
                className="flex items-center gap-2 py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                <Settings className="size-4" />
                <span className="hidden sm:inline">Settings</span>
              </TabsTrigger>
              <TabsTrigger
                value="score"
                className="flex items-center gap-2 py-3 data-[state=active]:bg-secondary data-[state=active]:text-secondary-foreground"
              >
                <ClipboardEdit className="size-4" />
                <span className="hidden sm:inline">Score Entry</span>
              </TabsTrigger>
              <TabsTrigger
                value="dashboard"
                className="flex items-center gap-2 py-3 data-[state=active]:bg-accent data-[state=active]:text-accent-foreground"
              >
                <BarChart3 className="size-4" />
                <span className="hidden sm:inline">Dashboard</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="settings">
              <SettingsScreen />
            </TabsContent>

            <TabsContent value="score">
              <ScoreEntryScreen />
            </TabsContent>

            <TabsContent value="dashboard">
              <DashboardScreen />
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </HackathonProvider>
  );
}
