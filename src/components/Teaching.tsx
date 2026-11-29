import { teaching } from "@/data/content";
import { SectionHeading } from "./SectionHeading";

export function Teaching() {
  const links = teaching.links.filter((l) => l.href);
  return (
    <section id="content" className="band">
      <div className="container section stack-40">
        <SectionHeading eyebrow="CONTENT" title="Teaching what I build" />
        <article className="teaching-card">
          <h3>
            {teaching.title}{" "}
            <span lang="ar" dir="rtl" className="teaching-arabic">
              ({teaching.titleArabic})
            </span>
          </h3>
          <p className="muted">{teaching.summary}</p>
          {links.length > 0 && (
            <div className="teaching-actions">
              {links.map((l, i) => (
                <a
                  key={l.label}
                  href={l.href!}
                  className={i === 0 ? "btn btn-primary" : "btn btn-outline"}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {l.label}
                </a>
              ))}
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
