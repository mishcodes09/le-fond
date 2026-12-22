import Image from "next/image";

export function ProjectComparison({ comparison }) {
  return <section className="sf-section"><div className="sf-container">
    <h2>Before and after.</h2>
    <div className="editorial-split">{["before", "after"].map(view => {
      const image = comparison[view];
      return <figure className="project-full-preview" key={view}>
        <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(max-width: 700px) 95vw, 600px" />
        <figcaption><h3>{view === "before" ? "Before" : "After"}</h3><p>{image.caption}</p></figcaption>
      </figure>;
    })}</div>
  </div></section>;
}
