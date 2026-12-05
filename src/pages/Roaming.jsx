import { useEffect } from "react";
import {
  Hero,
  Packages,
  Features,
  GeneralTariffs,
  BestTariffs,
  UsefulInfo,
  Faq,
} from "../components/roaming";
import "../components/roaming/roaming.css";

// Header and Footer are rendered globally in App.jsx, so they are not repeated here.
// (The older teammate page lives at /roming - this one is /roaming.)
export default function Roaming() {
  useEffect(() => {
    window.scrollTo(0, 0);
    const previous = document.title;
    document.title = "Ռոումինգ | Team";
    return () => {
      document.title = previous;
    };
  }, []);

  return (
    <div className="roam">
      <Hero />
      <Packages />
      <Features />
      <GeneralTariffs />
      <BestTariffs />
      <UsefulInfo />
      <Faq />
    </div>
  );
}
