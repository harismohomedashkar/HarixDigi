"use client";

import { useState } from "react";

export default function CollapsibleNotebook({ sidebar, children }) {
    const [open, setOpen] = useState(true);
    const label = open ? "Hide notes" : "Show notes";

    return (
        <>
            {/* desktop: the button sits in the sidebar, and stays as a slim rail when closed.
                small screens: the sidebar's own menu button stays in charge */}
            <div className={`relative lg:flex lg:shrink-0 ${open ? "" : "lg:w-52"}`}>
                <button
                    type="button"
                    className={`notebook-toggle absolute top-5 z-10 hidden whitespace-nowrap lg:block ${open ? "right-3" : "left-3 !w-auto px-2"}`}
                    aria-expanded={open}
                    aria-label={label}
                    title={label}
                    onClick={() => setOpen(!open)}
                >
                    {open ? "☰" : "☰ Show Sidebar"}
                </button>
                <div className={open ? "lg:flex" : "lg:hidden"}>{sidebar}</div>
            </div>
            <div className="min-w-0 flex-1 px-6 py-10 lg:px-12">{children}</div>
        </>
    );
}