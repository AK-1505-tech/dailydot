import { ChevronLeft, ChevronRight } from "lucide-react";
import { formatDay, formatWeekday } from "@/lib/journal";

// The date at the top of the page, plus the buttons that walk between days.
export default function JournalHeader({ date, isToday, onPrev, onNext, onToday }) {
  const navButton =
    "flex h-8 w-8 items-center justify-center rounded-full text-foreground/55 transition-colors hover:bg-foreground/[0.06] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

  return (
    <header className="flex items-end justify-between gap-6">
      <div className="min-w-0">
        <p className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
          {isToday ? "Today" : formatWeekday(date)}
        </p>
        <h1 className="mt-3 font-display text-[32px] font-normal leading-[1.05] tracking-[-0.015em] text-foreground sm:text-[40px]">
          {formatDay(date)}
        </h1>
      </div>

      <div className="flex shrink-0 items-center gap-1 pb-1">
        <button type="button" onClick={onPrev} aria-label="Previous day" className={navButton}>
          <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
        </button>
        <button
          type="button"
          onClick={onToday}
          className="rounded-full px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:bg-foreground/[0.06] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Today
        </button>
        <button type="button" onClick={onNext} aria-label="Next day" className={navButton}>
          <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
        </button>
      </div>
    </header>
  );
}