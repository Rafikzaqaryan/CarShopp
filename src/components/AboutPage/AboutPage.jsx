import { Building2 } from "lucide-react";
import Header from "../homePage/header/Header";
import Footer from "../homePage/Footer/Footer";
import AboutCorporate from "./AboutCorporate";
import AboutValues from "./AboutValues";
import AboutTeam from "./AboutTeam";
export default function AboutPage() {
  return (
    // <div>
    //   <Header />
    //   <AboutCorporate />
    //   <Footer />
    // </div>
    <div>
      <Header />
      <div className="bg-slate-50 min-h-screen py-12 sm:py-16 font-sans select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24">
          {/* 1. Page Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center space-x-1.5 bg-zinc-100 text-stone-800 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase mb-3">
              <Building2 className="h-3.5 w-3.5" />
              <span>OUR PROFILE</span>
            </div>
            <h1 className="font-extrabold text-3xl sm:text-5xl text-gray-900 tracking-tight">
              We Craft Premium Driving Journeys
            </h1>
            <p className="text-gray-500 text-sm sm:text-base mt-4 leading-relaxed">
              CARZONE is more than a showroom. It is a curated workspace where
              safety, personalized automotive imports, and long-term customer
              commitment coalesce.
            </p>
          </div>

          <AboutValues />

          <AboutCorporate />

          <AboutTeam />
        </div>
      </div>
      <Footer />
    </div>
  );
}
