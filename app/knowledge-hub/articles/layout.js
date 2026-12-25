import { Suspense } from "react";
import NotebookSidebar from "@/components/NotebookSidebar";
import CollapsibleNotebook from "@/components/CollapsibleNotebook";
import { getTree } from "@/lib/notebook";
import "./notebook.css";

function SidebarFallback() {
    return (
        <aside className="hidden w-72 shrink-0 border-r border-line px-3 py-6 lg:block">
            <p className="mb-3 px-3 text-xs uppercase tracking-[0.3em] !text-accent">Articles</p>
            <div className="space-y-2 px-3">
                {[...Array(6)].map((_, i) => (
                    <div key={i} className="h-5 animate-pulse rounded bg-tint" />
                ))}
            </div>
        </aside>
    );
}

export default function NotebookLayout({ children }) {
    return (
        <div className="notebook mx-auto flex w-full max-w-7xl flex-1 flex-col lg:flex-row">
            <CollapsibleNotebook
                sidebar={
                    <Suspense fallback={<SidebarFallback />}>
                        <NotebookSidebar tree={getTree()} />
                    </Suspense>
                }
            >
                {children}
            </CollapsibleNotebook>
        </div>
    );
}