"use client";
import { useEffect, useState } from "react";

export default function InsightsPage() {
  const [insights, setInsights] = useState<any[]>([]);

  useEffect(() => {
    fetch("http://localhost:4000/insights")
      .then((res) => res.json())
      .then((data) => setInsights(data.insights || []));
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 p-8">
      <h1 className="text-3xl font-bold mb-6">Productivity Insights</h1>
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {insights.map((insight: any, idx: number) => (
          <div key={idx} className="rounded-xl bg-slate-900 p-6 shadow">
            <div className="text-xs uppercase tracking-widest text-slate-400 mb-2">{insight.label}</div>
            <div className="text-2xl font-bold text-white mb-1">{insight.value}</div>
            <div className="text-sm text-emerald-400">{insight.change}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
