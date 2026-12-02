import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { base44 } from "@/api/base44Client";
import AddEntryForm from "@/components/journal/AddEntryForm";
import CarryOver from "@/components/journal/CarryOver";
import EntryList from "@/components/journal/EntryList";
import JournalHeader from "@/components/journal/JournalHeader";
import { BULLETS, BULLET_NAMES, nextBullet, shiftISO, todayISO } from "@/lib/journal";
import { useAuth } from "@/lib/AuthContext";

export const Route = createFileRoute("/_authed/")({
  head: () => ({ meta: [{ title: "Bullet Journal" }] }),
  component: JournalPage,
});

// The whole journal lives on this one page: the day you are looking at, its
// lines, and the tasks left unfinished on earlier days.
function JournalPage() {
  const { user, logout } = useAuth();
  const [date, setDate] = useState(todayISO());
  const [entries, setEntries] = useState([]);
  const [carryOver, setCarryOver] = useState([]);
  const [loading, setLoading] = useState(true);
  // Bumping this re-reads the day from the database after a change.
  const [reloadKey, setReloadKey] = useState(0);

  // Load the chosen day's lines plus every unfinished task from before it.
  useEffect(() => {
    let ignore = false;
    setLoading(true);

    (async () => {
      const [dayPage, earlierPage] = await Promise.all([
        base44.entities.JournalEntry.filter({ date }, { sort: "created_date" }),
        base44.entities.JournalEntry.filter({ type: "task", date: { $lt: date } }, { sort: "-date", limit: 50 }),
      ]);
      if (ignore) return;
      setEntries(dayPage.items);
      setCarryOver(earlierPage.items);
      setLoading(false);
    })();

    return () => {
      ignore = true;
    };
  }, [date, reloadKey]);

  // A new line always starts as a task bullet.
  async function addEntry(text) {
    const created = await base44.entities.JournalEntry.create({ date, text, type: "task" });
    setEntries((current) => [...current, created]);
  }

  // One click moves the bullet on: task → done → event → note → task.
  async function cycleBullet(entry) {
    const type = nextBullet(entry.type);
    setEntries((current) => current.map((item) => (item.id === entry.id ? { ...item, type } : item)));
    await base44.entities.JournalEntry.update(entry.id, { type });
  }

  async function deleteEntry(entry) {
    setEntries((current) => current.filter((item) => item.id !== entry.id));
    await base44.entities.JournalEntry.delete(entry.id);
  }

  // Move an unfinished task onto the day being viewed, so nothing gets lost.
  async function carryOverTask(task) {
    setCarryOver((current) => current.filter((item) => item.id !== task.id));
    setEntries((current) => [...current, { ...task, date }]);
    await base44.entities.JournalEntry.update(task.id, { date });
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-[620px] px-6 pb-24 pt-16 sm:px-10 sm:pt-24">
        <JournalHeader
          date={date}
          isToday={date === todayISO()}
          onPrev={() => setDate(shiftISO(date, -1))}
          onNext={() => setDate(shiftISO(date, 1))}
          onToday={() => setDate(todayISO())}
        />

        <div className="mt-10">
          <AddEntryForm onAdd={addEntry} />

          {loading ? (
            <p className="py-10 font-display text-[16px] italic text-muted-foreground/60">Opening the page…</p>
          ) : (
            <EntryList entries={entries} onCycleBullet={cycleBullet} onDelete={deleteEntry} />
          )}
        </div>

        <p className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70">
          {["task", "done", "event", "note"].map((type) => (
            <span key={type} className="inline-flex items-center gap-1.5">
              <span className="text-[13px] leading-none">{BULLETS[type]}</span>
              {BULLET_NAMES[type]}
            </span>
          ))}
        </p>

        <CarryOver tasks={carryOver} targetLabel={date} onCarryOver={carryOverTask} />

        <footer className="mt-16 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">
          <span className="truncate">{user?.full_name || user?.email || "Your journal"}</span>
          <button
            type="button"
            onClick={() => logout()}
            className="rounded-full px-2 py-1 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Sign out
          </button>
        </footer>
      </div>
    </div>
  );
}