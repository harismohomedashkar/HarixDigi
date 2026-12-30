import Link from "next/link";
import { NotebookText, StickyNote, CircleHelp, ChevronRight } from "lucide-react";
import { PageHead } from "@/components/blocks";
import { notes } from "@/lib/content";
import s from "./notes.module.css";

export const metadata = { title: "Notes" };

const icons = { notes: NotebookText, memos: StickyNote, "exam-questions": CircleHelp };

export default function Notes() {
    return (
        <>
            <PageHead title="Notes" />
            <section className="section"><div className="wrap">
                <div className={s.list}>
                    {notes.map((topic) => (
                        <article key={topic.slug} className={s.topic}>
                            <h2 className={s.title}>{topic.title}</h2>
                            <ul className={s.links}>
                                {topic.sections.map((sec) => {
                                    const Icon = icons[sec.slug] ?? NotebookText;
                                    return (
                                        <li key={sec.slug}>
                                            <Link href={`/knowledge-hub/notes/${topic.slug}/${sec.slug}`}>
                                                <Icon size={18} aria-hidden="true" />
                                                <span>{sec.label}</span>
                                                <ChevronRight size={16} aria-hidden="true" className={s.arrow} />
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>
                        </article>
                    ))}
                </div>
            </div></section>
        </>
    );
}