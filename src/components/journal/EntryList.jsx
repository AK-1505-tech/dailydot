import EntryRow from "@/components/journal/EntryRow";

// The day's entries. When the day is empty we say so quietly instead of
// leaving a blank gap on the page.
export default function EntryList({ entries, onCycleBullet, onDelete }) {
  if (entries.length === 0) {
    return (
      <p className="py-10 font-display text-[16px] italic leading-relaxed text-muted-foreground/80">
        Nothing logged yet. Write the first line above — a task, an appointment, or just a thought.
      </p>
    );
  }

  return (
    <ul className="mt-4 space-y-0.5">
      {entries.map((entry) => (
        <EntryRow key={entry.id} entry={entry} onCycleBullet={onCycleBullet} onDelete={onDelete} />
      ))}
    </ul>
  );
}