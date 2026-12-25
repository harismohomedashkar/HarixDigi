import "highlight.js/styles/github.css";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeHighlight from "rehype-highlight";
import { findByPath, getTree, getNote, getNotePaths } from "@/lib/notebook";

export function generateStaticParams() {
    return getNotePaths().map((p) => ({ slug: p.split("/") }));
}

export default async function NotePage({ params }) {
    const { slug } = await params;
    const note = getNote(slug.join("/"));
    const found = findByPath(getTree(), slug);
    if (!note || !found) notFound();

    const { node, trail } = found;
    return (
        <article className="mx-auto max-w-3xl">
            <p className="eyebrow">
                {trail.slice(0, -1).map((t) => t.title).join(" / ")}
            </p>
            {!note.hasH1 && <h1>{node.title}</h1>}
            <div className="markdown">
                <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    rehypePlugins={[rehypeSlug, [rehypeHighlight, { detect: false, ignoreMissing: true }]]}
                >
                    {note.content}
                </ReactMarkdown>
            </div>
        </article>
    );
}