import { ArrowRight } from "lucide-react";
import { formatShortDay } from "@/lib/journal";

// Tasks that were never ticked off on earlier days. One click moves a task
// into the day you are looking at, so nothing gets lost.
export default function CarryOver({ tasks, targetLabel, onCarryOver }) {
  if (tasks.length === 0) return null;

  return (
    <section className="mt-14 border-t border-border/70 pt-7">
      <h2 className="text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
        Unfinished from earlier
      </h2>

      <ul className="mt-3">
        {tasks.map((task) => (
          <li key={task.id} className="group flex items-start gap-1">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center text-[19px] leading-none text-foreground/30">•</span>

            <span className="min-w-0 flex-1 py-[7px] font-display text-[16px] leading-relaxed text-foreground/80">
              {task.text}
              <span className="ml-2 align-middle text-[11px] uppercase tracking-[0.16em] text-muted-foreground/70">
                {formatShortDay(task.date)}
              </span>
            </span>

            <button
              type="button"
              onClick={() => onCarryOver(task)}
              aria-label={`Carry over ${task.text}`}
              className="mt-1 flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:bg-foreground/[0.06] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              title={`Carry over to ${targetLabel}`}
            >
              Carry over
              <ArrowRight className="h-3 w-3" strokeWidth={1.75} />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}