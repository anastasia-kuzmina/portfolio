import { Nunito, Roboto_Flex } from "next/font/google";
import identityPreview from "../../../public/images/Stallet/system/brandbook/brandbook-identity-preview.webp";
import typePreview from "../../../public/images/Stallet/system/brandbook/brandbook-type-posters-preview.webp";
import { ProjectStage } from "../ProjectStage";
import type { StalletScreenshot } from "./StalletLightbox";
import { StalletSystemBento } from "./StalletSystemBento";
import { StalletSystemMedia } from "./StalletSystemMedia";

const robotoFlex = Roboto_Flex({
  subsets: ["latin"],
  axes: ["slnt"],
  variable: "--stallet-roboto",
  display: "swap",
  preload: false,
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--stallet-rounded",
  display: "swap",
  preload: false,
});

const nunitoEvent = Nunito({
  subsets: ["latin"],
  weight: ["700", "900"],
  variable: "--stallet-nunito-event",
  display: "swap",
  preload: false,
});

const basePath = "/images/Stallet/system/";
const media = (file: string, label: string, width: number, height: number) => ({ basePath, file, label, width, height });
const carouselSlide = (filename: string, label: string) => media(`Weekly program/${filename}.jpg`, label, 2160, 2700);

const STALLET_SYSTEM_ASSETS = {
  artists: ["artist-1.png", "artist-2.png", "artist-3.png", "artist-4.png"].map(file => `${basePath}artists/${file}`),
  brandbook: [
    { ...media("brandbook/brandbook-identity.png", "Logotype & seasonal palette", 13129, 4960), preview: identityPreview },
    { ...media("brandbook/brandbook-type-posters.png", "Typography & print poster direction", 13129, 4960), preview: typePreview },
  ],
  carousel: [
    carouselSlide("weekly program-cover", "Weekly program cover · 02–08 November"),
    media("Weekly program/weekly-program-week-45.png", "Weekly lineup · 02–08 November", 957, 1196),
    carouselSlide("weekly program-2", "05 November · Lívia Mattos"),
    carouselSlide("weekly program-3", "06 November · Ulrika Gunnarsson & Anders Larsson"),
    carouselSlide("weekly program -1", "08 November · Jakob Klang"),
  ],
  posts: [
    media("NOV/Jakob Klang.jpg", "Jakob Klang · Cover post", 957, 1196),
    media("event2.jpg", "Lívia Mattos · Feed post", 957, 1196),
  ],
  reels: [
    media("reel-1.png", "Logo intro", 1082, 1920),
    media("reel-2.png", "Date & artist", 1082, 1920),
    media("reel-3.png", "Editorial hook", 1082, 1920),
    media("reel-4.png", "stallet.st outro", 1082, 1920),
  ],
} satisfies { artists: string[] } & Record<"brandbook" | "carousel" | "posts" | "reels", StalletScreenshot[]>;

export function StalletSystem() {
  const { artists, ...mediaAssets } = STALLET_SYSTEM_ASSETS;

  return (
    <ProjectStage id="stallet-ui-system" number={2} title="UI system & social assets" accent="lime" defaultOpen>
      <div className="grid gap-12 min-[744px]:gap-16">
        <p className="case-copy">
          Rather than redesigning Stallet&apos;s identity from scratch, I translated the existing brand guidelines into a modular web UI system built incrementally alongside key screens, and extended the same seasonal language into reusable social media templates.
        </p>

        <StalletSystemMedia assets={mediaAssets}>
          <StalletSystemBento artists={artists} fontClassName={`${robotoFlex.variable} ${nunito.variable} ${nunitoEvent.variable}`} />
        </StalletSystemMedia>
      </div>
    </ProjectStage>
  );
}
