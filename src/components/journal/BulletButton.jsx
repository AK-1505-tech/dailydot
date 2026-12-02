import { BULLETS, BULLET_NAMES } from "@/lib/journal";

// The clickable bullet symbol. Each click hands the change up to the page,
// which cycles the entry through task → done → event → note.
export default function BulletButton({ type, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${BULLET_NAMES[type]} bullet. Click to change it.`}
      title="Click to change the bullet"
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[19px] leading-none text-foreground/60 transition-colors hover:bg-foreground/[0.06] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <span className={type === "done" ? "translate-y-[-1px] text-[17px]" : ""}>{BULLETS[type]}</span>
    </button>
  );
}