"use client";

/** The section links on a phone. Being a popover, it also closes on Escape or a tap outside. */
export function Menu({ links }: { links: string[][] }) {
  return (
    <div className="md:hidden">
      <button type="button" popoverTarget="menu" className="h-11 rounded-lg border border-text/40 px-4 font-medium">
        Menu
      </button>
      <nav
        id="menu"
        popover="auto"
        aria-label="Primary"
        onClick={(event) => event.currentTarget.hidePopover()}
        className="fixed inset-auto top-20 right-6 w-48 rounded-xl bg-bg-card p-2 text-text shadow-[0_8px_24px_rgba(0,0,0,0.16)]"
      >
        {links.map(([label, href]) => (
          <a key={href} href={href} className="block rounded-lg px-3 py-3 hover:bg-bg-elevated">
            {label}
          </a>
        ))}
      </nav>
    </div>
  );
}
