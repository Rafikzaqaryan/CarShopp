export default function AboutCorporate({ lang }) {
  const milestones = [
    {
      year: "2018",
      title: "Founding",
      desc: "CARZONE was founded in Yerevan by a passionate core team, aiming to transform the premium car buying experience in Armenia.",
    },
    {
      year: "2020",
      title: "Direct Sourcing",
      desc: "We secured direct import licenses with certified European and American dealership networks, eliminating middlemen and guaranteeing accident-free logs.",
    },
    {
      year: "2022",
      title: "Technical Center",
      desc: "We opened our state-of-the-art automotive maintenance and diagnostic hub, equipped with official computer software for premium brands.",
    },
    {
      year: "2025",
      title: "Digital & Leasing Integration",
      desc: "Partnered directly with major Armenian banks to implement lightning-fast, paperless auto-leasing and loan verification inside our showroom.",
    },
  ];

  return (
    <div
      id="about-timeline-roadmap"
      className="bg-white p-8 sm:p-12 rounded-[2.5rem] border border-gray-150 shadow-sm mb-16 font-sans select-none"
    >
      <h2 className="font-bold text-2xl sm:text-3xl text-gray-900 text-center mb-12">
        Our Corporate Milestones
      </h2>

      <div className="relative border-l border-gray-200 ml-4 sm:ml-8 space-y-12 pb-4">
        {milestones.map((m, idx) => (
          <div key={idx} className="relative pl-8 sm:pl-12 group">
            <div className="absolute -left-[9px] top-1 bg-white border-2 border-black h-4 w-4 rounded-full group-hover:bg-black transition-colors duration-300"></div>

            <div className="space-y-1.5">
              <span className="font-mono text-xs sm:text-sm font-extrabold text-white bg-black px-2.5 py-1 rounded-lg">
                {m.year}
              </span>

              <h3 className="font-bold text-base sm:text-lg text-gray-900 pt-1">
                {m.title}
              </h3>

              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed max-w-3xl">
                {m.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
