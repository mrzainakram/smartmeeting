"use client";

export default function NotificationsPage() {
  // Dummy notifications for UI
  const notifications = [
    {
      time: "08:15",
      channel: "Slack · #leadership",
      text: "Reminder: Strategy sync starts in 45 minutes.",
    },
    {
      time: "09:40",
      channel: "Email · Ops Bot",
      text: "Conflict detected in Product Review. Suggested new slot 11:30.",
    },
    {
      time: "12:05",
      channel: "Slack · DM",
      text: "3 tasks extracted from Growth Weekly notes.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 p-8">
      <h1 className="text-3xl font-bold mb-6">Reminders & Notifications</h1>
      <div className="space-y-5">
        {notifications.map((note, idx) => (
          <div key={idx} className="flex gap-4 rounded-xl bg-slate-900 p-4 shadow">
            <div>
              <p className="text-sm font-semibold text-white">{note.time}</p>
              <p className="text-xs text-slate-400">{note.channel}</p>
            </div>
            <p className="text-sm text-slate-200">{note.text}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-full bg-emerald-500/20 px-4 py-2 text-center text-xs text-emerald-200">
        WebSockets enabled · live updates stream in under 200ms.
      </div>
    </div>
  );
}
