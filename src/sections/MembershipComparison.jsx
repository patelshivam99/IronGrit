import SectionTitle from "../components/SectionTitle";

export default function MembershipComparison() {
  const comparisonData = [
    { feature: "Fitness Assessment", basic: true, transformation: true, elite: true },
    { feature: "Diet Plan", basic: false, transformation: true, elite: true },
    { feature: "Personal Training Guidance", basic: false, transformation: true, elite: true },
    { feature: "Locker Access & Shower Room", basic: false, transformation: true, elite: true },
    { feature: "Group Exercise Classes", basic: false, transformation: false, elite: true },
    { feature: "24/7 Facility Access", basic: false, transformation: false, elite: true },
  ];

  return (
    <section className="py-20 bg-bg border-b border-border/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionTitle
          title="Compare Membership Plans"
          subtitle="Review features side-by-side to find the ideal subscription plan for your training targets."
        />

        {/* Comparison Table */}
        <div className="max-w-4xl mx-auto overflow-x-auto rounded-2xl border border-border bg-surface">
          <table className="w-full min-w-[600px] text-left border-collapse">
            <thead>
              <tr className="border-b border-border/80 bg-bg/50">
                <th className="py-5 px-6 text-sm font-sans font-bold text-white uppercase tracking-wider">
                  Features & Benefits
                </th>
                <th className="py-5 px-6 text-sm font-display text-center text-white tracking-widest uppercase">
                  Basic
                </th>
                <th className="py-5 px-6 text-sm font-display text-center text-accent tracking-widest uppercase">
                  Transformation
                </th>
                <th className="py-5 px-6 text-sm font-display text-center text-white tracking-widest uppercase">
                  Elite
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {comparisonData.map((row, index) => (
                <tr
                  key={index}
                  className="hover:bg-bg/25 transition-colors duration-150"
                >
                  <td className="py-4.5 px-6 text-sm font-sans text-white/90 font-light">
                    {row.feature}
                  </td>
                  
                  {/* Basic */}
                  <td className="py-4.5 px-6 text-center">
                    {row.basic ? (
                      <span className="text-accent font-bold text-lg">✓</span>
                    ) : (
                      <span className="text-muted/30 text-sm">✗</span>
                    )}
                  </td>

                  {/* Transformation */}
                  <td className="py-4.5 px-6 text-center bg-accent/5">
                    {row.transformation ? (
                      <span className="text-accent font-bold text-lg">✓</span>
                    ) : (
                      <span className="text-muted/30 text-sm">✗</span>
                    )}
                  </td>

                  {/* Elite */}
                  <td className="py-4.5 px-6 text-center">
                    {row.elite ? (
                      <span className="text-accent font-bold text-lg">✓</span>
                    ) : (
                      <span className="text-muted/30 text-sm">✗</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </section>
  );
}
