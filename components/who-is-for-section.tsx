import { Check, X } from "lucide-react"

const suitableFor = [
  "Understand cryptocurrency market risk",
  "Want automated trade execution software",
  "Prefer spot trading environments",
  "Require non-custodial solutions",
]

const notSuitableFor = [
  "Expect guaranteed profits",
  "Seek managed accounts",
  "Trade with leverage",
  "Want financial advice",
]

export function WhoIsForSection() {
  return (
    <section className="bg-card/30 px-6 py-20 md:py-28">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl text-center mb-12">
          Who This Software Is For
        </h2>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-lg border border-border bg-card p-6">
            <h3 className="mb-6 text-lg font-semibold text-foreground">Suitable For Users Who:</h3>
            <ul className="space-y-4">
              {suitableFor.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-border bg-card p-6">
            <h3 className="mb-6 text-lg font-semibold text-muted-foreground">Not Suitable For Users Who:</h3>
            <ul className="space-y-4">
              {notSuitableFor.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <X className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
