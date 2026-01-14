import { Check } from "lucide-react"

const differentiators = [
  "Built exclusively for Binance spot markets",
  "No martingale logic",
  "No grid trading",
  "No leverage exposure",
  "No account custody",
  "Telegram-based execution control",
]

export function WhyDifferentSection() {
  return (
    <section className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl text-center">
          Why This Software Is Different
        </h2>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2">
          {differentiators.map((item, index) => (
            <li key={index} className="flex items-start gap-3">
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <span className="text-foreground">{item}</span>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-center text-muted-foreground">
          Designed as a technical execution tool, not a trading service.
        </p>
      </div>
    </section>
  )
}
