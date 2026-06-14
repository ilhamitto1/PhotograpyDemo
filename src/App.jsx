import FilmPosterIntro from "./components/FilmPosterIntro";
import CinematicStory from "./components/CinematicStory";
import FilmRollPortfolio from "./components/FilmRollPortfolio";
import Packages from "./components/Packages";
import BookingAssistant from "./components/BookingAssistant";
import BookingForm from "./components/BookingForm";
import FinalCredits from "./components/FinalCredits";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import MobileStickyCTA from "./components/MobileStickyCTA";

export default function App() {
  return (
    <>
      <div className="grain-overlay" aria-hidden="true" />
      <main>
        <FilmPosterIntro />
        <CinematicStory />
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
