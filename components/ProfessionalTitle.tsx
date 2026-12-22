export function ProfessionalTitle() {
  return (
    <section
      aria-labelledby="professional-title"
      className="mx-auto grid w-full max-w-[354px] justify-items-center gap-1 text-center min-[744px]:max-w-[506px] min-[744px]:translate-x-[48px]"
    >
      <h2
        id="professional-title"
        className="w-full text-metatext uppercase"
      >
        <span className="min-[744px]:hidden">
          PRODUCT &amp; VISUAL DESIGNER
        </span>
        <span className="hidden min-[744px]:inline">
          PRODUCT &amp; VISUAL DESIGNER
        </span>
      </h2>
      <p className="font-body text-body-sm text-body-copy">
        Clear, accessible interfaces for complex products—from Figma systems to working prototypes built with AI and code.
      </p>
    </section>
  );
}
