import Image from "next/image";

export function ProjectComparison({ comparison, afterHeading = "The finished website." }) {
  const hasBefore = Boolean(comparison.before?.src);
  const views = hasBefore ? ["before", "after"] : ["after"];
  return <section className="sf-section"><div className="sf-container">
    <h2>{hasBefore ? "Before and after." : afterHeading}</h2>
    <div className={hasBefore ? "editorial-split" : undefined}>{views.map(view => {
      const image = comparison[view];
      return <figure className="project-full-preview" key={view}>
        <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes={hasBefore ? "(max-width: 700px) 95vw, 600px" : "(max-width: 700px) 95vw, 1220px"} />
        <figcaption>{hasBefore && <h3>{view === "before" ? "Before" : "After"}</h3>}<p>{image.caption}</p></figcaption>
      </figure>;
    })}</div>
  </div></section>;
}
