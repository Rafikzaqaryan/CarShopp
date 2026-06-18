export default function FAQContactBox() {
  return (
    <div
      id="faq-contact-box"
      className="mt-16 bg-white border border-gray-150 rounded-3xl p-6 sm:p-8 text-center max-w-2xl mx-auto space-y-4 shadow-sm font-sans"
    >
      <h3 className="font-extrabold text-lg text-gray-900">
        Still have unresolved queries?
      </h3>
      <p className="text-gray-500 text-xs sm:text-sm leading-relaxed max-w-md mx-auto">
        Our customized specialist team remains prepared to offer deep guidance
        anytime. Dial our office or shoot a quick mail.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
        <a
          href="mailto:info@carzone.am"
          className="w-full sm:w-auto bg-black text-white hover:bg-neutral-900 font-semibold text-xs px-6 py-3 rounded-xl transition-all shadow cursor-pointer uppercase tracking-wider"
        >
          Email Us
        </a>
        <a
          href="tel:+37410555555"
          className="w-full sm:w-auto bg-transparent border border-gray-350 hover:border-black text-gray-800 font-semibold text-xs px-6 py-3 rounded-xl transition-all cursor-pointer uppercase tracking-wider"
        >
          +374 10 55-55-55
        </a>
      </div>
    </div>
  );
}
