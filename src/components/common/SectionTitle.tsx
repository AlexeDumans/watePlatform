type SectionTitleProps = {
  kicker: string;
  title: string;
  description: string;
};

export function SectionTitle({ kicker, title, description }: SectionTitleProps) {
  return (
    <div className="max-w-3xl space-y-4">
      <p className="text-sm uppercase tracking-[0.28em] text-tide/80">{kicker}</p>
      <h2 className="font-title text-4xl leading-tight text-foam sm:text-5xl">{title}</h2>
      <p className="max-w-2xl text-base leading-7 text-mist/78 sm:text-lg">{description}</p>
    </div>
  );
}
