"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [meetings, setMeetings] = useState<any[]>([]);
  const [extractedTasks, setExtractedTasks] = useState<any[]>([]);
  const [insights, setInsights] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);

  useEffect(() => {
    fetch("http://localhost:4000/meetings")
      .then((res) => res.json())
      .then((data) => setMeetings(data.data || []));
    fetch("http://localhost:4000/tasks")
      .then((res) => res.json())
      .then((data) => setExtractedTasks(data.tasks || []));
    fetch("http://localhost:4000/insights")
      .then((res) => res.json())
      .then((data) => setInsights(data.insights || []));
    // notifications can be fetched from a future endpoint
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <div className="mx-auto max-w-6xl px-6 py-12 lg:py-16">
        <header className="rounded-3xl bg-linear-to-br from-slate-900 via-indigo-900 to-purple-900 p-10 shadow-2xl ring-1 ring-white/10">
          <p className="text-sm uppercase tracking-[0.4em] text-indigo-200">
            Smart Meeting & Productivity Assistant
          </p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Plan smarter meetings, capture every action item, and protect focus
            time.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-indigo-100">
            Scheduler + NLP + insights bundled in a single cockpit so teams can
            run meetings that move work forward.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 text-sm font-medium">
            <button className="rounded-full bg-white/10 px-6 py-3 text-white backdrop-blur transition hover:bg-white/20" onClick={() => router.push("/scheduler")}>Meeting Scheduler</button>
            <button className="rounded-full bg-purple-600 px-6 py-3 text-white transition hover:bg-purple-700" onClick={() => router.push("/tasks")}>Task Auto-Assignment</button>
            <button className="rounded-full bg-emerald-600 px-6 py-3 text-white transition hover:bg-emerald-700" onClick={() => router.push("/insights")}>Productivity Insights</button>
            <button className="rounded-full bg-sky-600 px-6 py-3 text-white transition hover:bg-sky-700" onClick={() => router.push("/notifications")}>Reminders & Notifications</button>
          </div>
        </header>

        <main className="mt-10 grid gap-6 md:grid-cols-2">
          <section className="col-span-1 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-widest text-indigo-200">
                  Meeting scheduler
                </p>
                <h2 className="text-2xl font-semibold">Conflicts solved</h2>
              </div>
              <span className="rounded-full bg-indigo-500/20 px-4 py-1 text-xs text-indigo-200">
                AI proposals
              </span>
            </div>
            <div className="mt-6 space-y-4">
              {meetings.map((meeting: any) => (
                <article
                  key={meeting.title || meeting.id}
                  className="rounded-2xl border border-white/5 bg-white/5 p-4"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-300">{meeting.time}</p>
                      <p className="text-lg font-semibold text-white">
                        {meeting.title}
                      </p>
                    </div>
                    <div className="text-right text-xs text-slate-400">
                      <p>{meeting.participants?.join(", ")}</p>
                      <p className="text-emerald-300">{meeting.suggestion}</p>
                    </div>
                  </div>
                  {meeting.conflicts?.length > 0 && (
                    <div className="mt-3 rounded-xl bg-rose-500/10 p-3 text-sm text-rose-100">
                      Conflicts · {meeting.conflicts.join(", ")}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>

          <section className="col-span-1 rounded-3xl border border-white/10 bg-linear-to-br from-purple-700/30 via-slate-900 to-slate-900 p-6 backdrop-blur">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-widest text-purple-200">
                  Task auto-assignment
                </p>
                <h2 className="text-2xl font-semibold">Notes → actions</h2>
              </div>
              <span className="rounded-full bg-purple-500/30 px-4 py-1 text-xs text-purple-100">
                NLP
              </span>
            </div>
            <div className="mt-6 space-y-4">
              {extractedTasks.map((task: any) => (
                <article
                  key={task.title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  <p className="text-lg font-semibold">{task.title}</p>
                  <div className="mt-2 flex items-center justify-between text-sm text-slate-300">
                    <span>Owner · {task.owner}</span>
                    <span className="text-emerald-300">Due {task.due}</span>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-slate-300">
              “Keyword extraction + intent detection identify action items in
              under 2 seconds.”
            </div>
          </section>

          <section className="col-span-1 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-widest text-amber-200">
                  Productivity insights
                </p>
                <h2 className="text-2xl font-semibold">Balance focus</h2>
              </div>
              <button className="text-xs text-indigo-200">View dashboard</button>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {insights.map((insight: any) => (
                <div
                  key={insight.label}
                  className="rounded-2xl border border-white/10 bg-black/20 p-4"
                >
                  <p className="text-xs uppercase tracking-widest text-slate-400">
                    {insight.label}
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-white">
                    {insight.value}
                  </p>
                  <p className="text-sm text-emerald-300">{insight.change}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-white/10 bg-linear-to-r from-indigo-500/20 to-emerald-400/20 p-4 text-sm text-slate-200">
              Bottleneck alert · Design squad spent 64% time in meetings this
              week. Suggest reducing standups to three days.
            </div>
          </section>

          <section className="col-span-1 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-widest text-sky-200">
                  Reminders & notifications
                </p>
                <h2 className="text-2xl font-semibold">Always in sync</h2>
              </div>
              <button className="text-xs text-slate-300">Configure</button>
            </div>
            <div className="mt-6 space-y-5">
              {notifications.map((note) => (
                <article
                  key={note.time}
                  className="flex gap-4 rounded-2xl border border-white/10 bg-black/10 p-4"
                >
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {note.time}
                    </p>
                    <p className="text-xs text-slate-400">{note.channel}</p>
                  </div>
                  <p className="text-sm text-slate-200">{note.text}</p>
                </article>
              ))}
            </div>
            <div className="mt-4 rounded-full bg-emerald-500/20 px-4 py-2 text-center text-xs text-emerald-200">
              WebSockets enabled · live updates stream in under 200ms.
            </div>
          </section>
        </main>

        {/* Feature quick links below main dashboard */}
        <div className="mt-10 grid grid-cols-2 gap-6">
          <div className="rounded-2xl bg-slate-900 p-6 shadow-lg">
            <h3 className="text-xl font-bold mb-2">Meeting Scheduler</h3>
            <p className="mb-4 text-slate-300">Suggests optimal times, detects conflicts, proposes alternatives.</p>
            <button className="bg-indigo-600 px-4 py-2 rounded text-white" onClick={() => router.push("/scheduler")}>Go to Scheduler</button>
          </div>
          <div className="rounded-2xl bg-purple-900 p-6 shadow-lg">
            <h3 className="text-xl font-bold mb-2">Task Auto-Assignment</h3>
            <p className="mb-4 text-slate-300">Auto-create tasks from meeting notes using NLP.</p>
            <button className="bg-purple-600 px-4 py-2 rounded text-white" onClick={() => router.push("/tasks")}>Go to Tasks</button>
          </div>
          <div className="rounded-2xl bg-emerald-900 p-6 shadow-lg">
            <h3 className="text-xl font-bold mb-2">Productivity Insights</h3>
            <p className="mb-4 text-slate-300">Track meeting time vs productive hours. Visual dashboards.</p>
            <button className="bg-emerald-600 px-4 py-2 rounded text-white" onClick={() => router.push("/insights")}>View Insights</button>
          </div>
          <div className="rounded-2xl bg-sky-900 p-6 shadow-lg">
            <h3 className="text-xl font-bold mb-2">Reminders & Notifications</h3>
            <p className="mb-4 text-slate-300">Slack/email notifications for meetings, tasks, deadlines.</p>
            <button className="bg-sky-600 px-4 py-2 rounded text-white" onClick={() => router.push("/notifications")}>Configure Notifications</button>
          </div>
        </div>
      </div>
    </div>
  );
}
