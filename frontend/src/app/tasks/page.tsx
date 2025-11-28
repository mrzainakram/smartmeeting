"use client";
import { useEffect, useState } from "react";

export default function TasksPage() {
  const [tasks, setTasks] = useState<any[]>([]);

  useEffect(() => {
    fetch("http://localhost:4000/tasks")
      .then((res) => res.json())
      .then((data) => setTasks(data.tasks || []));
  }, []);





  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 p-8">
      <h1 className="text-3xl font-bold mb-6">Task Auto-Assignment</h1>
      <div className="space-y-4">
        {tasks.map((task: any, idx: number) => (
          <div key={idx} className="rounded-xl bg-slate-900 p-4 shadow">
            <div className="flex justify-between">
              <span className="font-semibold text-lg">{task.title}</span>
              <span className="text-emerald-400">Due: {task.due}</span>
            </div>
            <div className="text-slate-300">Owner: {task.owner}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
