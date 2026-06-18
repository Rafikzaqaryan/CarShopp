import { Award, Eye, HeartHandshake } from "lucide-react";
export default function AboutValues() {
  return (
    <div
      id="about-brand-values"
      className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 font-sans select-none"
    >
      <div className="bg-white p-8 rounded-3xl border border-gray-150 shadow-sm space-y-4 hover:shadow-md transition-shadow">
        <div className="h-12 w-12 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center">
          <Eye className="h-6 w-6" />
        </div>
        <h3 className="font-bold text-lg text-gray-900">Our Vision</h3>
        <p className="text-gray-500 text-sm leading-relaxed">
          To remain Armenia's premier portal for verified high-end vehicles,
          ensuring absolute vehicle-log transparency and long-term warranty
          security.
        </p>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-gray-150 shadow-sm space-y-4 hover:shadow-md transition-shadow">
        <div className="h-12 w-12 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
          <Award className="h-6 w-6" />
        </div>
        <h3 className="font-bold text-lg text-gray-900">Premium Standard</h3>
        <p className="text-gray-500 text-sm leading-relaxed">
          Every single chassis undergoes rigid 150-point diagnostic tests,
          detail cleaning, and thorough testing filters. Refusal to settle
          underlies our workmanship.
        </p>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-gray-150 shadow-sm space-y-4 hover:shadow-md transition-shadow">
        <div className="h-12 w-12 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center">
          <HeartHandshake className="h-6 w-6" />
        </div>
        <h3 className="font-bold text-lg text-gray-900">Customer Devotion</h3>
        <p className="text-gray-500 text-sm leading-relaxed">
          We walk hand-in-hand during your complete discovery loop: sorting
          legal registration logs, customs processes, state plates, and annual
          servicing schedules.
        </p>
      </div>
    </div>
  );
}
