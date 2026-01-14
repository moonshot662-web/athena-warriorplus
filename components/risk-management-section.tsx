import { Shield, Clock, StopCircle, TrendingUp, Percent } from "lucide-react"

const controls = [
  { icon: Percent, text: "Fixed position sizing" },
  { icon: Clock, text: "Daily execution limits" },
  { icon: StopCircle, text: "Automated execution stops" },
  { icon: TrendingUp, text: "Spot trading only" },
  { icon: Shield, text: "No leverage exposure" },
]

export function RiskManagementSection() {
  return (
    <section className="px-6 py-28 md:py-36 bg-gradient-to-b from-background to-card/40">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl text-center">
          Integrated Safety Controls
        </h2>

        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {controls.map((control, index) => (
            <li
              key={index}
              className="flex items-center gap-4 rounded-xl border border-white/15 bg-white/[0.07] backdrop-blur-xl p-6 shadow-xl shadow-black/15 hover:bg-white/10 hover:border-primary/20 transition-all duration-300"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/20">
                <control.icon className="h-5 w-5 text-primary" />
              </div>
              <span className="text-foreground font-medium">{control.text}</span>
            </li>
          ))}
        </ul>

        <p className="mt-12 text-center text-sm text-muted-foreground">
          Each user operates independently using their own Binance account.
        </p>
      </div>
    </section>
  )
}
