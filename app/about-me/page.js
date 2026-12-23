import { MapPin, Mail, Phone, Globe, ExternalLink, Briefcase, GraduationCap, Award, Code } from "lucide-react";
import { PageHead, CallToAction } from "@/components/blocks";
import { profile, stats, experience, education, awards, skills } from "./cv";
import s from "./about.module.css";

export const metadata = { title: "About" };

export default function About() {
  return (
    <>
      {/* <PageHead title="About HarixDigi" intro="We are a software startup that helps organisations design, build and run digital products." /> */}

      <section className={`section ${s.page}`}><div className="wrap">
        {/* ---------- profile ---------- */}
        <header className={s.hero}>
          <div className={s.avatar} aria-hidden="true">{profile.initials}</div>
          <div>
            <h2 className={s.name}>{profile.name}</h2>
            <p className={s.role}>{profile.title}</p>
            <ul className={s.contacts}>
              <li><MapPin size={16} aria-hidden="true" />{profile.location}</li>
              <li><Mail size={16} aria-hidden="true" /><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
              <li><Phone size={16} aria-hidden="true" /><a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a></li>
              <li><Globe size={16} aria-hidden="true" /><a href={`https://${profile.site}`} target="_blank" rel="noopener noreferrer">{profile.site}</a></li>
              <li><ExternalLink size={16} aria-hidden="true" /><a href={`https://${profile.linkedin}`} target="_blank" rel="noopener noreferrer">{profile.linkedin}</a></li>
            </ul>
          </div>
          <p className={s.summary}>{profile.summary}</p>
          <dl className={s.stats}>
            {stats.map(([n, label]) => (
              <div key={label} className={s.stat}><dt>{n}</dt><dd>{label}</dd></div>
            ))}
          </dl>
        </header>

        <div className={s.layout}>
          {/* ---------- experience ---------- */}
          <div>
            <h2 className={s.title}><Briefcase size={18} aria-hidden="true" />Work experience</h2>
            <ol className={s.timeline}>
              {experience.map((job) => (
                <li key={job.company + job.period} className={s.job}>
                  <div className={s.jobHead}>
                    <h3>{job.company}</h3>
                    <span className={s.period}>{job.period}</span>
                  </div>
                  <p className={s.place}>{job.role} · {job.place}</p>
                  <ul className={s.badges}>{job.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                  {job.projects.map((p) => (
                    <div key={p.name} className={s.project}>
                      <h4><span>Project</span>{p.name}</h4>
                      <ul className={s.points}>{p.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                    </div>
                  ))}
                </li>
              ))}
            </ol>
          </div>

          {/* ---------- sidebar ---------- */}
          <aside className={s.aside}>
            <section className={s.panel}>
              <h2 className={s.title}><GraduationCap size={18} aria-hidden="true" />Education</h2>
              {education.map((e) => (
                <div key={e.school} className={s.edu}>
                  <h3>{e.school}</h3>
                  <span className={s.period}>{e.period}</span>
                  <p className={s.eduTitle}>{e.title}</p>
                  <ul className={s.points}>{e.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                </div>
              ))}
            </section>

            <section className={s.panel}>
              <h2 className={s.title}><Award size={18} aria-hidden="true" />Awards &amp; certifications</h2>
              <ul className={s.awards}>
                {awards.map(([t, by, when]) => (
                  <li key={t}><strong>{t}</strong><span>{by}</span><span>{when}</span></li>
                ))}
              </ul>
            </section>

            <section className={s.panel}>
              <h2 className={s.title}><Code size={18} aria-hidden="true" />Skills</h2>
              {skills.map(([group, items]) => (
                <div key={group} className={s.skillGroup}>
                  <h3>{group}</h3>
                  <ul className={s.chips}>{items.map((i) => <li key={i}>{i}</li>)}</ul>
                </div>
              ))}
            </section>
          </aside>
        </div>
      </div></section>

      {/* <CallToAction /> */}
    </>
  );
}