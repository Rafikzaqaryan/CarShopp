import { HelpCircle } from "lucide-react";
import Header from "../homePage/Header/Header";
import Footer from "../homePage/Footer/Footer";
import SupportPart from "./SupportPart";
import FAQContactBox from "./FaqContact";

export default function FaqPage() {
  return (
    <div>
      <Header />
      <div className="bg-slate-50 min-h-screen py-12 sm:py-16 font-sans select-none">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center space-x-1.5 bg-zinc-100 text-stone-850 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase mb-3.5">
              <HelpCircle className="h-4 w-4" />
              <span>SUPPORT CENTER</span>
            </div>
            <h1 className="font-extrabold text-3xl sm:text-4xl text-gray-900 tracking-tight">
              How can we assist you?
            </h1>
            <p className="text-gray-500 text-sm sm:text-base mt-3 leading-relaxed">
              Acquire direct answers detailing options regarding leasing terms,
              manufacturer-backed warranties, test driving steps, and delivery
              programs.
            </p>
          </div>
          <SupportPart />

          <FAQContactBox />
        </div>
      </div>
      <Footer />
    </div>
  );
}
