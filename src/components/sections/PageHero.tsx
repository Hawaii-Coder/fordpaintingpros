type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="wrap reveal">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p className="sub">{description}</p>
      </div>
    </section>
  );
}
