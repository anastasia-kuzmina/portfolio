import { AboutContent } from "../../../components/AboutContent";
import { AboutDialog } from "../../../components/AboutDialog";

export default function AboutOverlay() {
  return (
    <AboutDialog>
      <AboutContent />
    </AboutDialog>
  );
}
