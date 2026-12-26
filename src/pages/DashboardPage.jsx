
import { appointments } from "../data/appointment"

export default function DashboardPage() {
  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="font-display text-4xl text-brass">Today</h1>
      <ul className="mt-6 space-y-3">
        {appointments.map((a) => (
          <li key={a.id} className="flex gap-4 rounded-2xl border border-line bg-surface p-4">
            <span className="font-display text-xl text-brass">{a.time}</span>
            <span>
              <span className="block font-bold">{a.name}</span>
              <span className="block text-muted">{a.service}</span>
            </span>
          </li>
        ))}
      </ul>
    </main>
  )
}