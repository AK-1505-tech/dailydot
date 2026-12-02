import { X } from "lucide-react";
import BulletButton from "@/components/journal/BulletButton";
import { cn } from "@/lib/utils";

// One line of the day's log: the bullet, the text, and a quiet delete button.
export default function EntryRow({ entry, onCycleBullet, onDelete }) {
  const isDone = entry.type === "done";

  return (
    <li className="group flex items-start gap-1">
      <BulletButton type={entry.type} onClick={() => onCycleBullet(entry)} />

      <span
        className={cn(
          "min-w-0 flex-1 py-[7px] font-display text-[17px] leading-relaxed text-foreground transition-colors",
          isDone && "text-muted-foreground line-through decoration-foreground/30 decoration-1",
        )}
      >
        {entry.text}
      </span>

      <button
        type="button"
        onClick={() => onDelete(entry)}
        aria-label="Delete entry"
        title="Delete entry"
        className="mt-1.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-muted-foreground/50 opacity-60 transition hover:bg-foreground/[0.06] hover:text-foreground focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
      >
        <X className="h-3.5 w-3.5" strokeWidth={1.75} />
      </button>
    </li>
  );
}