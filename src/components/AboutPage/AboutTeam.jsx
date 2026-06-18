export default function AboutTeam() {
  const leaders = [
    {
      name: "Arthur Davtyan",
      role: "Founder & CEO",
      bio: "With over 15 years of industry experience, Arthur's focus is to raise premium standards and streamline custom vehicle imports in clean segments.",
      initials: "AD",
    },
    {
      name: "Mariam Sargsyan",
      role: "Chief Investment & Finance Advisor",
      bio: "Specialize in optimizing auto-payment, tax registration structures, and private corporate-fleet leasing setups securely.",
      initials: "MS",
    },
    {
      name: "Karen Karapetyan",
      role: "Lead Master of Mechanics",
      bio: "Guarantees full diagnostic fidelity. Under his inspection, every vehicle is double-checked before the keys make it to our customers.",
      initials: "KK",
    },
  ];

  return (
    <div id="about-team-grid" className="space-y-12 mb-8 font-sans select-none">
      <div className="text-center max-w-xl mx-auto">
        <h2 className="font-extrabold text-2xl sm:text-3xl text-gray-900">
          Meet Our Directors
        </h2>
        <p className="text-gray-400 text-xs sm:text-sm mt-1">
          The automotive pioneers committing daily to your security
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {leaders.map((leader, idx) => (
          <div
            key={idx}
            className="bg-white border border-gray-150 rounded-2xl p-6 text-center space-y-4 hover:shadow-md transition-shadow"
          >
            {/* Visual Avatar Placeholder with initials */}
            <div className="h-16 w-16 bg-neutral-900 text-white font-mono font-bold text-lg rounded-full flex items-center justify-center mx-auto shadow-md">
              {leader.initials}
            </div>

            <div className="space-y-1">
              <h4 className="font-sans font-extrabold text-base text-gray-900">
                {leader.name}
              </h4>
              <p className="text-xs font-semibold text-emerald-850 font-sans tracking-wide uppercase bg-emerald-50 inline-block px-2.5 py-0.5 rounded-md">
                {leader.role}
              </p>
            </div>

            <p className="text-gray-500 text-xs leading-relaxed max-w-xs mx-auto">
              {leader.bio}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
