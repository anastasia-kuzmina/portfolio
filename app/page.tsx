import { Footer } from "../components/Footer";
import { HomeHero } from "../components/HomeHero";
import { Header } from "../components/Header";
import { ProfessionalTitle } from "../components/ProfessionalTitle";
import { ProjectCards } from "../components/ProjectCards";

export default function Home() {
  return (
    <>
      <main>
        <HomeHero header={<Header />} intro={<ProfessionalTitle />} />
        <ProjectCards />
      </main>
      <Footer />
    </>
  );
}
