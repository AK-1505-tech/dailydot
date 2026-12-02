import { useState } from "react";

// The single line input at the top of the day. Pressing Enter or clicking Add
// appends the text as a new entry (which starts as a task bullet).
export default function AddEntryForm({ onAdd }) {
  const [text, setText] = useState("");

  function submit(event) {
    event.preventDefault();
    const value = text.trim();
    if (!value) return;
    onAdd(value);
    setText("");
  }

  return (
    <form onSubmit={submit} className="flex items-center gap-1 border-b border-border pb-2 focus-within:border-foreground/30">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center text-[19px] leading-none text-foreground/30">•</span>

      <input
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Work, study, errands, ideas…"
        aria-label="New journal entry"
        autoComplete="off"
        className="min-w-0 flex-1 bg-transparent py-2 font-display text-[17px] text-foreground placeholder:text-muted-foreground/60 focus:outline-none"
      />

      <button
        type="submit"
        className="shrink-0 rounded-full px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:bg-foreground/[0.06] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        Add
      </button>
    </form>
  );
}