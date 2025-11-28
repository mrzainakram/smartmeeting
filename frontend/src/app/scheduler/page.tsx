"use client";
import { useEffect, useState } from "react";

export default function SchedulerPage() {
  const [meetings, setMeetings] = useState<any[]>([]);

  useEffect(() => {
    fetch("http://localhost:4000/meetings")
      .then((res) => res.json())
      .then((data) => setMeetings(data.data || []));
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 p-8">
      <h1 className="text-3xl font-bold mb-6">Meeting Scheduler</h1>
      <div className="space-y-4">
        {meetings.map((meeting: any, idx: number) => (
          <div key={idx} className="rounded-xl bg-slate-900 p-4 shadow">
            <div className="flex justify-between">
              <span className="font-semibold text-lg">{meeting.title}</span>
              <span className="text-indigo-400">{meeting.time}</span>
            </div>
            <div className="text-slate-300">Participants: {meeting.participants?.join(", ")}</div>
            <div className="text-rose-400">Conflicts: {meeting.conflicts?.join(", ")}</div>
            <div className="text-emerald-400">Suggestion: {meeting.suggestion}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
