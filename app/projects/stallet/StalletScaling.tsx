"use client";

import { Maximize2 } from "lucide-react";
import { useState } from "react";
import { ProjectStage } from "../ProjectStage";
import { StalletArtwork, StalletLightbox, type StalletScreenshot } from "./StalletLightbox";

const basePath = "/images/Stallet/Scaling/";

const screens = {
  expressive: [
    { file: "about-stallet.jpg", label: "About Stallet", caption: "Editorial story, inline-image hero & venue timeline", height: 8668 },
    { file: "membership.jpg", label: "Membership", caption: "Tier comparison cards & step-by-step join flow", height: 5522 },
    { file: "gift-cards.jpg", label: "Gift cards", caption: "Amount selector, visual voucher & purchase steps", height: 4336 },
  ],
  utility: [
    { file: "contact.jpg", label: "Contact & directions", caption: "Venue map, transit tabs & team directory", height: 5600 },
    { file: "faq.jpg", label: "FAQ", caption: "Jump navigation & grouped accessibility/ticket accordions", height: 4552 },
  ],
};

const takeaways = [
  {
    title: "Where AI accelerated the work",
    body: "Turning structured page outlines and existing UI tokens into multi-section drafts in hours rather than days, making it easy to test layout pacing across five very different page types.",
  },
  {
    title: "Where manual craft was essential",
    body: "Fine-tuning header responsiveness where inline photos and uppercase display headlines wrap together, balancing visual rhythm across sections, and fixing responsive edge cases that generated layouts missed.",
  },
];

type ScalingScreen = (typeof screens.expressive)[number];

function ScreenshotRow({ items, wide = false, onSelect }: {
  items: ScalingScreen[];
  wide?: boolean;
  onSelect: (screenshot: StalletScreenshot) => void;
}) {
  return (
    <ul className={`grid gap-6 ${wide ? "min-[744px]:grid-cols-2" : "min-[744px]:grid-cols-3"}`}>
      {items.map((item) => {
        const screenshot = { ...item, width: 2880, basePath };

        return (
          <li key={item.file} className="min-w-0">
            <button
              type="button"
              aria-haspopup="dialog"
              aria-label={`Open full page preview of ${item.label}`}
              onClick={() => onSelect(screenshot)}
              className="group block w-full cursor-pointer rounded-xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-lime"
            >
              <span className={`case-media block w-full group-hover:border-white/25 motion-safe:transition-colors [&>img]:block [&>img]:h-full [&>img]:w-full [&>img]:object-cover [&>img]:object-top ${wide ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
                <StalletArtwork screenshot={screenshot} />
              </span>
              <span className="mt-3 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
                <span className="case-heading text-base font-medium">{item.label}</span>
                <span aria-hidden="true" className="case-meta inline-flex items-center gap-1.5 whitespace-nowrap text-xs">
                  Full page <Maximize2 size={13} />
                </span>
              </span>
              <span className="case-meta mt-1 block text-sm [overflow-wrap:anywhere]">{item.caption}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export function StalletScaling() {
  const [selected, setSelected] = useState<StalletScreenshot | null>(null);

  return (
    <ProjectStage id="stallet-scaling" number={4} title="AI-assisted scaling & refinement" accent="lime" defaultOpen>
      <h3 className="case-heading text-h3">Scaling five secondary pages with a system in place</h3>
      <div className="case-copy mt-4 max-w-[66ch]!">
        <p>Once the visual language, grid rules, and core event discovery flows were locked, I used AI-assisted workflows to rapidly scaffold the remaining pages of the site—covering editorial storytelling (About Stallet), conversion flows (Membership and Gift cards), and everyday visitor utilities (Contact &amp; directions, FAQ).</p>
        <p>AI significantly sped up layout exploration and multi-section assembly across five distinct page types. Reaching production quality, however, still required substantial manual craft: refining header responsiveness where inline imagery sits directly inside large display typography, aligning curved section transitions, and resolving responsive edge cases across breakpoints so every page held up cleanly within the Figma system.</p>
      </div>

      <div className="mt-8 grid gap-8">
        <ScreenshotRow items={screens.expressive} onSelect={setSelected} />
        <ScreenshotRow items={screens.utility} wide onSelect={setSelected} />
      </div>

      <div className="mt-12 grid gap-8 min-[744px]:grid-cols-2">
        {takeaways.map(({ title, body }) => (
          <div key={title} className="border-t border-white/10 pt-5">
            <h3 className="case-heading text-h4 font-medium">{title}</h3>
            <p className="case-copy mt-2">{body}</p>
          </div>
        ))}
      </div>

      <StalletLightbox screenshot={selected} onClose={() => setSelected(null)} />
    </ProjectStage>
  );
}
