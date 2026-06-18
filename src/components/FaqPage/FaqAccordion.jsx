import { ChevronDown, ChevronUp } from "lucide-react";

export default function FAQAccordion({
  faq,
  idx,
  isOpen,
  lang,
  toggleAccordion,
}) {
  return (
    <div className="bg-white rounded-2xl border border-gray-150 transition-all duration-300 shadow-sm overflow-hidden">
      {/* Accordion trigger panel */}
      <button
        onClick={() => toggleAccordion(idx)}
        className="w-full text-left px-6 py-5 flex items-center justify-between hover:bg-slate-50 transition-colors focus:outline-none cursor-pointer"
      >
        <span className="font-bold text-sm sm:text-base text-gray-900 pr-4">
          {faq.text1}
        </span>

        <span className="p-1 rounded-lg bg-gray-50 text-gray-500 shrink-0">
          {isOpen ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </span>
      </button>

      {/* Accordion expand/collapse panel details */}
      <div
        className={`transition-all duration-300 ease-out overflow-hidden ${
          isOpen ? "max-h-96 border-t border-gray-100" : "max-h-0"
        }`}
      >
        <p className="px-6 py-5 text-xs sm:text-sm text-gray-600 leading-relaxed font-normal bg-slate-50/50">
          {faq.text2}
        </p>
      </div>
    </div>
  );
}
