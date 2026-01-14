export function PerformanceContextSection() {
  const performanceData = [
    { month: "July", condition: "Ranging markets", outcome: "+18%" },
    { month: "August", condition: "High volatility", outcome: "+31%" },
    { month: "September", condition: "Choppy conditions", outcome: "+22%" },
    { month: "October", condition: "Bullish expansion", outcome: "+61%" },
    { month: "November", condition: "Trending markets", outcome: "+38%" },
    { month: "December", condition: "Volatile conditions", outcome: "+27%" },
  ]

  return (
    <section className="bg-card/30 px-6 py-20 md:py-28">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl text-center">
          Performance Context (Illustrative Only)
        </h2>

        <p className="mt-8 text-center text-muted-foreground leading-relaxed">
          Athena Spot Engine underwent internal testing across different market environments to observe execution
          behavior and system stability. These figures are provided solely for context and do not represent typical or
          guaranteed results.
        </p>

        <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6 md:p-8 shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="py-4 px-4 text-left text-sm font-semibold text-foreground">Month</th>
                  <th className="py-4 px-4 text-left text-sm font-semibold text-foreground">Market Condition</th>
                  <th className="py-4 px-4 text-right text-sm font-semibold text-foreground">Observed Outcome</th>
                </tr>
              </thead>
              <tbody>
                {performanceData.map((row, index) => (
                  <tr
                    key={row.month}
                    className={`border-b border-white/5 transition-colors hover:bg-white/5 ${
                      index === performanceData.length - 1 ? "border-b-0" : ""
                    }`}
                  >
                    <td className="py-4 px-4 text-sm text-muted-foreground">{row.month}</td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">{row.condition}</td>
                    <td className="py-4 px-4 text-right text-sm font-medium text-emerald-400">{row.outcome}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-6 text-xs text-muted-foreground/70 text-center italic">
            Past observations do not guarantee future results. Trading involves substantial risk of loss.
          </p>
        </div>
      </div>
    </section>
  )
}
