import Container from "../layout/Container";

const studioFrames = [
  {
    src: "/gallery/arena-code.jpg",
    alt: "Minimalist developer desk with laptop code editor and UI sketch notebook",
    discipline: "Code & Systems",
    caption: "24-hour implementation rounds built with plain web standards and real constraints.",
  },
  {
    src: "/gallery/arena-design.jpg",
    alt: "Printed interface wireframe sheets and marine-teal paper swatch cards on a studio desk",
    discipline: "Interface Design",
    caption: "Wireframes, layout studies, and typographic hierarchies submitted directly for peer review.",
  },
  {
    src: "/gallery/arena-review.jpg",
    alt: "Two university designers reviewing a web layout together on a wide studio monitor",
    discipline: "Peer Evaluation",
    caption: "Anonymous scoring rounds where entries are evaluated on execution and clarity.",
  },
];

export default function ShowcaseGallery() {
  return (
    <section id="studio" className="scroll-mt-16 border-t border-line bg-surface py-16 sm:py-20">
      <Container>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="text-[28px] font-bold tracking-tight text-ink sm:text-[34px]">
              Inside the SkillArena workflow
            </h2>
            <p className="mt-2 text-base text-muted">
              Every round moves from a focused brief to a working submission and an anonymous peer
              critique.
            </p>
          </div>
          <p className="tabular-mono text-xs text-muted">01 &ndash; 03 &middot; Daily cycle</p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {studioFrames.map((frame, index) => (
            <figure
              key={frame.src}
              className="overflow-hidden rounded-[10px] border border-line bg-page"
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
              <figcaption className="p-5">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-sm font-bold text-ink">{frame.discipline}</p>
                  <span className="tabular-mono text-xs text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{frame.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
