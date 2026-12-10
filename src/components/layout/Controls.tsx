"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

export function Announcement() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    try {
      setVisible(!sessionStorage.getItem("announcement-dismissed"));
    } catch {}
  }, []);
  return (
    visible && (
      <aside className="announcement">
        Maximalist Home Decor
        <button
          aria-label="Dismiss announcement"
          onClick={() => {
            setVisible(false);
            try {
              sessionStorage.setItem("announcement-dismissed", "1");
            } catch {}
          }}
        >
          ×
        </button>
      </aside>
    )
  );
}

export function Menu({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <div className="mobile-menu">
      <button
        ref={toggle}
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        ☰
      </button>
      <dialog
        aria-label="Navigation"
        ref={dialog}
        onClose={() => toggle.current?.focus()}
      >
        <button aria-label="Close menu" onClick={() => dialog.current?.close()}>
          ×
        </button>
        <nav
          aria-label="Mobile"
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) dialog.current?.close();
          }}
        >
          {children}
        </nav>
      </dialog>
    </div>
  );
}
