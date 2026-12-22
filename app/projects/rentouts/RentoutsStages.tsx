import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { ProjectStage } from "../ProjectStage";
import { RentoutsDesignSystem } from "./RentoutsDesignSystem";
import { RentoutsWalkthroughPlayer } from "./RentoutsWalkthroughPlayer";
import overview from "./RentoutsOverview.module.css";
import styles from "./RentoutsStages.module.css";

const assetPath = "/images/rentouts/stages/";
const fullWidth = "(min-width: 1440px) 1360px, (min-width: 744px) calc(100vw - 80px), calc(100vw - 32px)";
const halfWidth = "(min-width: 1440px) 669px, (min-width: 744px) calc((100vw - 104px) / 2), calc(100vw - 32px)";
const cardWidth = "(min-width: 1440px) 389px, (min-width: 744px) calc((100vw - 272px) / 3), calc(100vw - 80px)";

function Artwork({
  name,
  alt,
  width,
  height,
  sizes = fullWidth,
}: {
  name: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
}) {
  return (
    <Image
      className={styles.artwork}
      src={assetPath + name + ".png"}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
    />
  );
}

function Research() {
  return (
    <div className={styles.research}>
      <div className={styles.researchColumn}>
        <div className={styles.challenge}>
          <h3 className="case-heading text-h3">The design challenge</h3>
          <p className="case-copy">The core challenge was making property listing effortless for local landlords with limited technical experience. While defining the scope and site architecture, I focused on:</p>
          <ul className="case-copy case-list list-disc">
            <li>Simple tools for managing property details</li>
            <li>Guided steps for taking and uploading photos</li>
            <li>Basic filters to help screen prospective tenants</li>
            <li>Lightweight inquiry management without complex messaging clutter</li>
          </ul>
        </div>
        <Image
          className={styles.artwork}
          src={assetPath + "site-map.svg"}
          alt="Rentouts site map and property listing flows"
          width={668}
          height={477}
          unoptimized
        />
      </div>
      <div className={styles.researchColumn}>
        <div className={styles.references}>
          <h3 className="case-heading text-h3">References</h3>
          <p className="case-copy">{"My primary benchmarks for this project were platforms like Airbnb, Rentola,  Rent.com, Zillow and Apartment list,  I thoroughly analyzed their user flows, focusing on listing scenarios, tour requests (where applicable), and the functionality of user accounts. While Rentouts required only a minimal feature set, the core functionalities were carefully designed to meet the needs of all user groups effectively and intuitively."}</p>
        </div>
        <Artwork name="references" alt="Reference screenshots from rental platforms" width={1338} height={958} sizes={halfWidth} />
      </div>
    </div>
  );
}

function VisualIdentity() {
  return (
    <div className={styles.identity}>
      <div className={styles.palette}>
        <div className={styles.pink}>
          <h3 className="text-h3">#F6D7DF</h3>
          <p>A soft, pastel pink that conveys warmth and approachability. It adds a sense of friendliness and comfort, making the brand feel welcoming to users.</p>
          <h3 className="text-h3">Tone of voice</h3>
          <p>Welcoming &amp; trustworthy: The combination of soft pink and calming green fosters trust and comfort—key emotions for users searching for or listing properties.</p>
        </div>
        <div className={styles.red}>
          <h3 className="text-h3">#D4134F</h3>
          <p>A bold and vibrant red-pink that exudes energy and confidence. It acts as the primary accent color, creating strong visual impact while maintaining elegance and professionalism.</p>
        </div>
        <div className={styles.teal}>
          <h3 className="text-h3">#058C84</h3>
          <p>A calm, teal-green shade that symbolizes trust, stability, and growth. It provides a soothing contrast to the vibrant red-pink, balancing the palette with a sense of reliability and harmony.</p>
        </div>
      </div>
      <div className={styles.threeColumns}>
        <div className={styles.principle}>
          <Image className={styles.brandGraphic} src={assetPath + "brand-symbol.svg"} alt="House shape, letter R, and dot" width={251} height={100} />
          <div>
            <h3 className="case-heading text-h3">Iconic symbol</h3>
            <p>The house-shaped icon with the bold “R.” instantly communicates the platform’s focus on real estate and rentals. The dot adds a sense of completion and trustworthiness, while keeping the design modern and minimal.</p>
          </div>
        </div>
        <div className={styles.principle}>
          <Image className={styles.brandGraphic} src={assetPath + "brand-wordmark.svg"} alt="Rentouts wordmark" width={350} height={56} />
          <div>
            <h3 className="case-heading text-h3">Typography</h3>
            <p>The wordmark uses clean, rounded typography that is approachable and easy to read. The bold font emphasizes stability and confidence, appealing to both tenants and property owners.</p>
          </div>
        </div>
        <div className={styles.principle}>
          <div className={styles.swatches} aria-hidden="true"><span /><span /></div>
          <div>
            <h3 className="case-heading text-h3">Color palette</h3>
            <p>Vibrant pink symbolizes energy, innovation, and a fresh approach to rental workflows, making the brand stand out from competitors in the Sri Lankan market. Contrasting black adds professionalism and balance, ensuring the brand is taken seriously.</p>
          </div>
        </div>
      </div>
      <Artwork name="logo-applications" alt="Rentouts logo applications in pink, black, and white" width={2720} height={800} />
    </div>
  );
}

const walkthrough = [
  {
    title: "Finding a rental",
    description: "Streamlined search and booking help tenants move from discovery to a viewing request with minimal friction.",
    points: [
      ["Instant search & filtering:", "Browse listings by city or Colombo district from the homepage, then narrow results with real-time filters."],
      ["Low-friction inquiry:", "Start a tour request with only essential fields—users can fill out the form first and sign in right before sending to prevent drop-offs."],
      ["Built-in tracking:", "Every submitted request is saved automatically in the user's account"],
    ],
    image: "walkthrough-finding",
    alt: "Rentouts homepage with the rental search field",
  },
  {
    title: "Listing a property",
    description: "Designed for the primary landlord persona  ( 50–60 y.o.men) who are less tech-savvy and cautious with new digital tools.",
    points: [
      ["Pre-set details:", "Owners choose from structured options with Google-powered address lookup, typing only the neighborhood manually."],
      ["Guided photo upload:", "Clear prompts make adding and removing property photos straightforward."],
      ["Preset screening questions:", "Owners pick from ready-made questions tenants answer during requests — saving time and improving match quality"],
    ],
    image: "walkthrough-listing",
    alt: "Rentouts homepage with the List your property entry point",
  },
  {
    title: "Managing listings & tour requests",
    description: "A shared account dashboard keeps post-inquiry management lightweight for both sides.",
    points: [
      ["For owners:", "View, edit, disable, or delete listings, check verification statuses, and review tenant details and screening answers to accept or decline tours."],
      ["For tenants:", "Track request statuses in one place—once approved, owners and tenants move directly to email or messaging apps instead of managing an in-platform chat."],
    ],
    image: "walkthrough-managing",
    alt: "Rentouts account dashboard and its listings and requests navigation",
  },
] as const;

function Walkthrough() {
  return (
    <div className={styles.threeColumns}>
      {walkthrough.map(({ title, description, points, image, alt }) => {
        const video = [".mp4", ".webm"]
          .map((extension) => assetPath + image + extension)
          .find((source) => existsSync(join(process.cwd(), "public", source)));

        return (
          <article className={styles.walkthroughCard} key={title}>
            <div>
              <h3 className="case-heading text-h3">{title}</h3>
              <p className="case-copy">{description}</p>
              <ul className="case-copy case-list list-disc">
                {points.map(([label, text]) => <li key={label}><strong>{label}</strong> {text}</li>)}
              </ul>
            </div>
            {video ? (
              <RentoutsWalkthroughPlayer title={title} poster={assetPath + image + ".png"} source={video} />
            ) : (
              <Artwork name={image} alt={alt} width={777} height={466} sizes={cardWidth} />
            )}
          </article>
        );
      })}
    </div>
  );
}

function Outcome() {
  return (
    <div className={styles.outcome}>
      <div className={styles.outcomeCopy}>
        <p className="case-copy">Within a tight timeline, the structured, iterative process delivered a clean MVP that solved the platform’s core UX problems:</p>
        <ul className="case-copy case-list list-disc">
          <li><strong>Clearer property management:</strong> Straightforward tools for adding and updating listing features.</li>
          <li><strong>Lower-friction listing flow:</strong> Guided steps that simplify decisions and reduce landlord drop-offs.</li>
          <li><strong>Upfront tenant screening:</strong> Simple screening filters to help landlords filter out unsuitable inquiries early.</li>
          <li><strong>Lightweight inquiry management:</strong> Clear request handling without unnecessary messaging complexity.</li>
        </ul>
        <p className="case-copy"><strong>Challenges</strong> Formal testing with target users was outside the project scope. Rather than relying purely on assumptions, I ran informal usability tests with acquaintances and folded their feedback directly into UX improvements</p>
      </div>
      <Artwork name="outcome-showcase" alt="Showcase of the Rentouts mobile listing, filtering, and inquiry screens" width={2737} height={1320} />
      <div className={styles.outcomeCopy}>
        <h3 className="case-heading text-h4">Key takeaways</h3>
        <ol className="case-copy case-list list-decimal">
          <li><strong>Align early on structure:</strong> Investing upfront in client requirements, sitemapping, and wireframing drastically reduced revisions during visual design.</li>
          <li><strong>Use foundations strategically for MVPs:</strong> Adapting an existing component library or pre-made design system—rather than building everything from scratch—saves time and keeps the UI consistent on tight timelines.</li>
        </ol>
      </div>
    </div>
  );
}

export function RentoutsStages() {
  return (
    <section id="stages" className={`${overview.closingSection} ${styles.stages}`} aria-label="Stages">
      <ProjectStage number={1} title="Research and site mapping"><Research /></ProjectStage>
      <ProjectStage number={2} title="Wireframe prototyping">
        <div className={styles.wireframes}>
          <p className="case-copy">Built an interactive wireframe prototype mapping all core MVP screens—including search and filtering, property details, the step-by-step listing flow, account views, and pop-up states. Stripping away visual styling early made it easy to validate usability, align on scope, and finalize the UX before starting visual design.</p>
          <Image
            className={styles.artwork}
            src={assetPath + "wireframes.png"}
            alt="Rentouts wireframe prototypes for searching, listing, and managing rentals"
            width={4080}
            height={1268}
            unoptimized
          />
        </div>
      </ProjectStage>
      <ProjectStage number={3} title="Visual identity"><VisualIdentity /></ProjectStage>
      <ProjectStage number={4} title="Design system"><RentoutsDesignSystem /></ProjectStage>
      <ProjectStage number={5} title="Product walkthrough"><Walkthrough /></ProjectStage>
      <ProjectStage number={6} title="Project outcome"><Outcome /></ProjectStage>
    </section>
  );
}
