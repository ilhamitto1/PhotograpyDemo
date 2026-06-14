import { lazy, Suspense } from "react";
import FilmPosterIntro from "./components/FilmPosterIntro";
import FilmRollPortfolio from "./components/FilmRollPortfolio";
import Packages from "./components/Packages";
import BookingAssistant from "./components/BookingAssistant";
import BookingForm from "./components/BookingForm";
import FinalCredits from "./components/FinalCredits";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import MobileStickyCTA from "./components/MobileStickyCTA";

const CinematicStory = lazy(
  () => import("./components/CinematicStory"),
);

function SectionFallback({ className = "h-[60vh]" }) {
  return (
    <div
      className={`animate-pulse bg-film-charcoal ${className}`}
      aria-hidden="true"
    />
  );
}

export default function App() {
  return (
    <>
      <div className="grain-overlay" aria-hidden="true" />
      <main>
        <FilmPosterIntro />
        <Suspense fallback={<SectionFallback className="min-h-[85vh] bg-film-black" />}>
          <CinematicStory />
        </Suspense>
        <FilmRollPortfolio />
        <Packages />
        <BookingAssistant />
        <BookingForm />
        <FinalCredits />
      </main>
      <FloatingWhatsApp />
      <MobileStickyCTA />
    </>
  );
}
