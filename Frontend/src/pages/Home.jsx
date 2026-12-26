import Hero from "../components/landing/Hero";
import ProblemSection from "../components/landing/ProblemSection";
import ShowcaseGallery from "../components/landing/ShowcaseGallery";
import ChallengeDirectory from "../components/landing/ChallengeDirectory";
import HowItWorks from "../components/landing/HowItWorks";
import ComparisonTable from "../components/landing/ComparisonTable";
import FaqSection from "../components/landing/FaqSection";
import FinalCta from "../components/landing/FinalCta";

export default function Home() {
  return (
    <>
      <Hero />
      <ProblemSection />
      <ShowcaseGallery />
      <ChallengeDirectory />
      <HowItWorks />
      <ComparisonTable />
      <FaqSection />
      <FinalCta />
    </>
  );
}
