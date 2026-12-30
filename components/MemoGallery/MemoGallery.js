"use client";
import { useEffect, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from "lucide-react";
import s from "./MemoGallery.module.css";

// words that should stay upper-case when a title is made from a filename
const ACRONYMS = /^(aws|ec2|ebs|efs|ami|iam|vpc|eni|nat|ip|ips|dns|s3|rds|sqs|sns|ssh|cli|sdk|sg|acl|elb|alb|nlb|asg|cdn|api|mfa|saa|c\d+)$/i;

// "/memos/aws/03-ec2-ip-addresses.webp"  ->  "EC2 IP addresses"
function titleFrom(src) {
    const base = decodeURIComponent(src.split("/").pop()).replace(/\.[^.]+$/, "").replace(/^\d+[-_ ]*/, "").replace(/[-_]+/g, " ").trim();
    if (!base) return "Memo";
    const words = base.split(" ").map((w) => (ACRONYMS.test(w) ? w.toUpperCase() : w));
    const out = words.join(" ");
    return out.charAt(0).toUpperCase() + out.slice(1);
}

// images: array of "path.webp" strings, or { src, title } when you want your own title
export default function MemoGallery({ images: input }) {
    const images = input.map((im) => (typeof im === "string" ? { src: im } : im))
        .map((im) => ({ ...im, title: im.title ?? titleFrom(im.src) }));
    const dlg = useRef(null);
    const [nat, setNat] = useState(0);     // natural width of the open image (for zoom)
    const [i, setI] = useState(null);      // index of the open image, null = closed
    const [zoom, setZoom] = useState(false);
    const n = images.length;

    const open = (k) => { setI(k); setZoom(false); setNat(0); dlg.current?.showModal(); };
    const close = () => dlg.current?.close();
    const go = (d) => { setI((k) => (k + d + n) % n); setZoom(false); setNat(0); };

    useEffect(() => {
        if (i === null) return;
        const onKey = (e) => {
            if (e.key === "ArrowRight") go(1);
            if (e.key === "ArrowLeft") go(-1);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [i]);

    const cur = i === null ? null : images[i];

    return (
        <>
            <ul className={s.grid}>
                {images.map((im, k) => (
                    <li key={im.src}>
                        <button type="button" className={s.card} onClick={() => open(k)} aria-label={`Open ${im.title}`}>
                            <img src={im.src} alt="" loading="lazy" decoding="async" />
                            <span className={s.caption}><b>{String(k + 1).padStart(2, "0")}</b> {im.title}</span>
                        </button>
                    </li>
                ))}
            </ul>

            <dialog ref={dlg} className={s.dialog} onClose={() => setI(null)} onClick={(e) => e.target === e.currentTarget && close()} aria-label="Memo viewer">
                {cur && (
                    <>
                        <div className={s.top}>
                            <strong className={s.title}>{cur.title}</strong>
                            <span className={s.count}>{i + 1} / {n}</span>
                            <button type="button" onClick={() => go(-1)} aria-label="Previous"><ChevronLeft size={20} /></button>
                            <button type="button" onClick={() => go(1)} aria-label="Next"><ChevronRight size={20} /></button>
                            <button type="button" onClick={() => setZoom(!zoom)} aria-label={zoom ? "Zoom out" : "Zoom in"}>
                                {zoom ? <ZoomOut size={20} /> : <ZoomIn size={20} />}
                            </button>
                            <button type="button" onClick={close} aria-label="Close"><X size={20} /></button>
                        </div>
                        <div className={`${s.stage} ${zoom ? s.zoomed : ""}`}>
                            <img
                                src={cur.src} alt={cur.title}
                                style={nat ? { "--w": nat } : undefined}
                                onLoad={(e) => setNat(e.currentTarget.naturalWidth)}
                                onClick={() => setZoom(!zoom)}
                            />
                        </div>
                    </>
                )}
            </dialog>
        </>
    );
}