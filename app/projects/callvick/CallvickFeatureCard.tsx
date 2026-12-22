import Image from "next/image";

export function CallvickFeatureCard({
  iconSrc,
  title,
  paragraphs,
  process = false,
}: {
  iconSrc: string;
  title: string;
  paragraphs: readonly string[];
  process?: boolean;
}) {
  return (
    <article className={process
      ? "grid min-w-0 content-start gap-3 rounded-lg border border-white-10 border-t-accent-teal bg-white-10 px-3.5 py-3 wrap-anywhere"
      : "case-entry grid gap-2"}>
      <Image className={process ? undefined : "hidden"} src={iconSrc} alt="" width={24} height={24} />
      <div className="grid gap-2">
        <h3 className={process ? "text-base font-semibold leading-tight text-accent-teal" : "case-heading text-h4"}>{title}</h3>
        <div className={process ? "text-body-sm text-body-copy" : "case-copy"}>
          {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </div>
    </article>
  );
}
