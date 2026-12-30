import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";
import { PageHead } from "@/components/blocks";
import MemoGallery from "@/components/MemoGallery/MemoGallery";
import { folderImages } from "@/lib/folder-images";
import { notes } from "@/lib/content";
import s from "./section.module.css";

export const dynamicParams = false;   // only the pages listed in content.js exist; built once at deploy time

export function generateStaticParams() {
    return notes.flatMap((t) => t.sections.map((sec) => ({ topic: t.slug, section: sec.slug })));
}

function find(topicSlug, sectionSlug) {
    const topic = notes.find((t) => t.slug === topicSlug);
    const section = topic?.sections.find((x) => x.slug === sectionSlug);
    return topic && section ? { topic, section } : null;
}

export async function generateMetadata({ params }) {
    const { topic: t, section: x } = await params;
    const hit = find(t, x);
    return { title: hit ? `${hit.section.label} · ${hit.topic.title}` : "Notes" };
}

export default async function NoteSection({ params }) {
    const { topic: t, section: x } = await params;
    const hit = find(t, x);
    if (!hit) notFound();
    const { topic, section } = hit;

    // every image in the section's folder, sorted 01-, 02-, ...
    // default folder: public/notes/<topic>/<section>/   (override with "folder" in content.js)
    const images = folderImages(section.gallery ?? `notes/${topic.slug}/${section.slug}`);

    return (
        <>
            <PageHead title={section.label} intro={topic.title} />
            <section className="section"><div className="wrap">
                <div className={s.bar}>
                    <Link href="/knowledge-hub/notes" className={s.back}><ArrowLeft size={16} aria-hidden="true" /> Back to notes</Link>
                    {section.pdf && (
                        <div className={s.actions}>
                            <a href={section.pdf} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} aria-hidden="true" /> Open in new tab</a>
                            <a href={section.pdf} download><Download size={16} aria-hidden="true" /> Download</a>
                        </div>
                    )}
                </div>

                {section.pdf && (
                    <>
                        <object data={`${section.pdf}#view=FitH`} type="application/pdf" className={s.viewer} aria-label={`${section.label} PDF`}>
                            <p className={s.fallback}>Your browser can't show this PDF here. <a href={section.pdf}>Open the PDF</a>.</p>
                        </object>
                        <a href={section.pdf} target="_blank" rel="noopener noreferrer" className={`btn ${s.mobileOpen}`}>Open PDF</a>
                    </>
                )}

                {images.length > 0 && <MemoGallery images={images} />}
            </div></section>
        </>
    );
}