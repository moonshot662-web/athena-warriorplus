import { Check, X } from "lucide-react"

const doesItems = [
  "Monitors market conditions automatically",
  "Executes spot trades via Binance API",
  "Applies predefined internal risk controls",
  "Operates continuously without manual input",
]

const doesNotItems = ["A signal service", "A copy-trading platform", "A managed account", "A guaranteed profit system"]

export function WhatItDoesSection() {
  return (
    <section className="px-6 py-28 md:py-36 bg-gradient-to-b from-background to-card/50">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl text-center text-balance">
          What Athena Spot Engine Is — And Is Not
        </h2>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-white/15 bg-white/[0.07] backdrop-blur-xl p-10 shadow-2xl shadow-black/20 hover:shadow-primary/10 transition-shadow duration-300">
            <ul className="space-y-6">
              {doesItems.map((item, index) => (
                <li key={index} className="flex items-start gap-4">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/20">
                    <Check className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-foreground text-lg">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/[0.07] backdrop-blur-xl p-10 shadow-2xl shadow-black/20">
            <h3 className="mb-6 text-lg font-semibold text-muted-foreground">This software is NOT:</h3>
            <ul className="space-y-6">
              {doesNotItems.map((item, index) => (
                <li key={index} className="flex items-start gap-4">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted/50">
                    <X className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <span className="text-muted-foreground text-lg">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-16 text-center text-sm text-muted-foreground border-t border-white/10 pt-12">
          All execution logic is proprietary and runs server-side. No strategy parameters are exposed to users.
        </p>
      </div>
    </section>
  )
}
