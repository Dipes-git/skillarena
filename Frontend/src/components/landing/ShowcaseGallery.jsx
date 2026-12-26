import Container from "../layout/Container";

const disciplineFrames = [
  {
    src: "/gallery/arena-code.jpg",
    alt: "Minimalist developer desk with laptop code editor and UI sketch notebook",
    discipline: "Code & Systems",
    format: "HTML / CSS / JS",
    caption: "Accessible components and algorithms shipped in 24 hours without bloated boilerplate.",
  },
  {
    src: "/gallery/arena-design.jpg",
    alt: "Printed interface wireframe sheets and marine-teal paper swatch cards on a studio desk",
    discipline: "Interface Design",
    format: "PNG / JPG / PDF",
    caption: "High-contrast interfaces, transit screens, and structured layouts judged for clarity.",
  },
  {
    src: "/gallery/cat-writing.jpg",
    alt: "Compact silver mechanical keyboard next to an open linen notebook and black pen",
    discipline: "Technical Writing",
    format: "Docs & Guides",
    caption: "Concise incident runbooks, API explanations, and error guidance under strict word caps.",
  },
  {
    src: "/gallery/cat-photo.jpg",
    alt: "Matte black camera resting beside black-and-white architectural contact sheets",
    discipline: "Editorial Photo",
    format: "Original Capture",
    caption: "Architectural geometry, lighting studies, and composition briefs evaluated by peers.",
  },
];

export default function ShowcaseGallery() {
  return (
    <section id="studio" className="scroll-mt-16 border-t border-line bg-surface py-16 sm:py-20">
      <Container>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="text-[28px] font-bold tracking-tight text-ink sm:text-[34px]">
              Four disciplines. One daily standard.
            </h2>
            <p className="mt-2 text-base text-muted">
              Each track uses the same 24-hour submission window, explicit constraints, and
              anonymous peer scoring.
            </p>
          </div>
          <p className="tabular-mono text-xs text-muted">01 &ndash; 04 &middot; Active tracks</p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {disciplineFrames.map((frame, index) => (
            <figure
              key={frame.src}
              className="flex flex-col overflow-hidden rounded-[10px] border border-line bg-page"
            >
              <img
                src={frame.src}
                alt={frame.alt}
                width="900"
                height="600"
                loading="lazy"
                decoding="async"
                className="aspect-[3/2] w-full border-b border-line bg-hero-tint object-cover"
              />
              <figcaption className="flex flex-1 flex-col p-5">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-sm font-bold text-ink">{frame.discipline}</p>
                  <span className="tabular-mono text-xs text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="tabular-mono mt-0.5 text-xs text-muted">{frame.format}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{frame.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
