import React, { useState } from "react";
import {
  LayoutGrid,
  Activity,
  Heart,
  Moon,
  User,
  Bell,
  ChevronRight,
  Zap
} from "lucide-react";

// --- Sub-Components ---

const RecommendationCard = ({ title, desc, tag, color, onClick }) => (
  <div 
    onClick={onClick}
    className="glass-card p-5 rounded-3xl hover:scale-[1.02] transition-transform cursor-pointer group relative overflow-hidden"
  >
    <div className={`w-2 h-12 rounded-full absolute left-0 top-1/2 -translate-y-1/2 ${color}`}></div>
    <div className="flex justify-between items-start mb-4">
      <span className="text-[10px] font-bold uppercase tracking-[2px] opacity-60">
        {tag}
      </span>
      <ChevronRight
        size={18}
        className="opacity-0 group-hover:opacity-100 transition-opacity text-primary"
      />
    </div>
    <h3 className="text-lg font-semibold mb-1">{title}</h3>
    <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
  </div>
);

const WorkoutDetail = ({ onBack }) => (
  <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
    <button
      onClick={onBack}
      className="text-primary mb-8 flex items-center gap-2 hover:translate-x-[-4px] transition-transform"
    >
      <ChevronRight className="rotate-180" size={20} /> Back to Dashboard
    </button>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
      <div className="glass-card rounded-[40px] overflow-hidden border border-white/10">
        <div className="h-80 bg-gradient-to-br from-primary/20 to-transparent flex items-center justify-center">
          <Zap size={80} className="text-primary animate-pulse" />
        </div>
      </div>
      <div>
        <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-xs font-bold">
          RECOVERY ACTION
        </span>
        <h2 className="text-4xl font-bold mt-4 mb-6">Zone 2 Steady State</h2>
        <p className="text-slate-400 leading-relaxed mb-8">
          Your HRV is slightly lower than your 7-day average. A low-intensity
          cardio session will increase blood flow and aid muscle repair without
          overtaxing your nervous system.
        </p>
        <div className="space-y-4">
          <div className="flex justify-between border-b border-white/5 pb-4">
            <span className="text-slate-400">Target Heart Rate</span>
            <span className="font-bold text-white">125 - 135 BPM</span>
          </div>
          <div className="flex justify-between border-b border-white/5 pb-4">
            <span className="text-slate-400">Duration</span>
            <span className="font-bold text-white">35 Minutes</span>
          </div>
        </div>
        <button className="w-full bg-primary py-4 rounded-2xl mt-10 font-bold hover:shadow-[0_0_20px_rgba(124,58,237,0.4)] transition-all text-white">
          Start Session
        </button>
      </div>
    </div>
  </div>
);

const GoalsScreen = () => (
  <div className="max-w-2xl mx-auto py-10 animate-in fade-in duration-500">
    <h2 className="text-3xl font-bold mb-2">What's your focus?</h2>
    <p className="text-slate-400 mb-10">
      The recommendation engine adjusts based on your primary goal.
    </p>
    <div className="grid grid-cols-1 gap-4">
      {["Peak Performance", "Longevity & Health", "Stress Reduction", "Weight Management"].map((goal) => (
        <div
          key={goal}
          className="glass-card p-6 rounded-2xl flex justify-between items-center cursor-pointer hover:border-primary/50 group transition-all"
        >
          <span className="text-lg font-medium">{goal}</span>
          <div className="w-6 h-6 rounded-full border-2 border-slate-700 group-hover:border-primary transition-colors"></div>
        </div>
      ))}
      <button className="mt-8 bg-white text-black py-4 rounded-2xl font-bold hover:bg-slate-200 transition-colors">
        Save Preferences
      </button>
    </div>
  </div>
);

// --- Main App ---

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="flex min-h-screen bg-[#05070A] text-white">
      {/* Sidebar Navigation */}
      <nav className="w-24 border-r border-white/5 flex flex-col items-center py-10 gap-10 sticky top-0 h-screen">
        <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center font-bold text-xl shadow-lg shadow-primary/20 cursor-pointer">
          A
        </div>
        
        <div className="flex flex-col gap-8">
          <LayoutGrid
            onClick={() => setActiveTab("dashboard")}
            className={`cursor-pointer transition-all ${
              activeTab === "dashboard" ? "text-primary scale-110" : "text-slate-500 opacity-40 hover:opacity-100"
            }`}
          />
          <Activity
            onClick={() => setActiveTab("goals")}
            className={`cursor-pointer transition-all ${
              activeTab === "goals" ? "text-primary scale-110" : "text-slate-500 opacity-40 hover:opacity-100"
            }`}
          />
          <Heart className="text-slate-500 opacity-40 hover:opacity-100 cursor-pointer transition-all" />
          <Moon className="text-slate-500 opacity-40 hover:opacity-100 cursor-pointer transition-all" />
        </div>

        <div className="mt-auto opacity-40 hover:opacity-100 cursor-pointer transition-all">
          <User />
        </div>
      </nav>

      {/* Main UI */}
      <main className="flex-1 p-12 max-w-6xl mx-auto">
        
        {/* Dashboard View */}
        {activeTab === "dashboard" && (
          <div className="animate-in fade-in duration-500">
            <header className="flex justify-between items-center mb-12">
              <div>
                <h1 className="text-4xl font-bold tracking-tight">
                  Focus: <span className="text-primary">Recovery</span>
                </h1>
                <p className="text-slate-400 mt-2">
                  Your AI engine has analyzed your sleep data. Here is your plan.
                </p>
              </div>
              <div className="relative cursor-pointer group">
                <Bell className="text-slate-400 group-hover:text-white transition-colors" />
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-accent rounded-full"></div>
              </div>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="glass-card p-6 rounded-3xl border-b-4 border-b-primary shadow-xl shadow-primary/5">
                <p className="text-slate-400 text-sm mb-1">Readiness Score</p>
                <p className="text-3xl font-bold">88%</p>
              </div>
              <div className="glass-card p-6 rounded-3xl border-b-4 border-b-secondary shadow-xl shadow-secondary/5">
                <p className="text-slate-400 text-sm mb-1">Sleep Quality</p>
                <p className="text-3xl font-bold">7.2h</p>
              </div>
              <div className="glass-card p-6 rounded-3xl border-b-4 border-b-accent shadow-xl shadow-accent/5">
                <p className="text-slate-400 text-sm mb-1">Active Minutes</p>
                <p className="text-3xl font-bold">42m</p>
              </div>
            </div>

            {/* Recommendations Section */}
            <section>
              <div className="flex justify-between items-end mb-8">
                <h2 className="text-xl font-semibold">Tailored for You</h2>
                <button className="text-primary text-sm font-medium hover:underline transition-all">
                  View All
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <RecommendationCard
                  onClick={() => setActiveTab("detail")}
                  tag="Morning Routine"
                  title="Breathwork & Mobility"
                  desc="Based on your 62bpm resting heart rate, start with a 5-minute CO2 table."
                  color="bg-primary"
                />
                <RecommendationCard
                  onClick={() => setActiveTab("detail")}
                  tag="Nutrition"
                  title="Low Glycemic Lunch"
                  desc="To avoid the afternoon slump, we recommend a high-protein bowl with avocado."
                  color="bg-secondary"
                />
                <RecommendationCard
                  onClick={() => setActiveTab("detail")}
                  tag="Fitness"
                  title="Zone 2 Steady State"
                  desc="Keep your heart rate between 130-140 bpm for 30 minutes today."
                  color="bg-accent"
                />
                <RecommendationCard
                  onClick={() => setActiveTab("detail")}
                  tag="Mindfulness"
                  title="NSDR (Yoga Nidra)"
                  desc="Replenish dopamine levels with a 10-minute non-sleep deep rest session."
                  color="bg-white"
                />
              </div>
            </section>
          </div>
        )}

        {/* Action Detail View */}
        {activeTab === "detail" && (
          <WorkoutDetail onBack={() => setActiveTab("dashboard")} />
        )}

        {/* Goals View */}
        {activeTab === "goals" && (
          <GoalsScreen />
        )}

      </main>
    </div>
  );
}