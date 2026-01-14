import { Button } from "@/components/ui/button"
import { Check, ArrowRight } from "lucide-react"

const features = ["No subscriptions", "License-based access", "Telegram-controlled execution"]

export function PricingSection() {
  return (
    <section className="px-6 py-28 md:py-36 bg-gradient-to-b from-card/40 to-background">
      <div className="mx-auto max-w-md">
        <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl text-center">
          One-Time Execution Software License
        </h2>

        <div className="relative mt-14 rounded-3xl border-2 border-primary/40 bg-white/[0.08] backdrop-blur-xl p-12 shadow-2xl shadow-primary/20">
          {/* Premium glow effect */}
          <div className="absolute -inset-2 bg-gradient-to-b from-primary/20 via-primary/10 to-transparent rounded-3xl blur-2xl -z-10" />

          <div className="text-center">
            <p className="text-6xl font-bold text-foreground">$66.99</p>
            <p className="mt-4 text-primary text-xl font-semibold">Lifetime Access</p>
            <p className="mt-4 text-muted-foreground text-base">
              Includes server-side execution access, software updates, and Telegram control interface.
            </p>
          </div>

          <ul className="mt-10 space-y-5">
            {features.map((feature, index) => (
              <li key={index} className="flex items-center gap-4">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/20">
                  <Check className="h-4 w-4 text-primary" />
                </div>
                <span className="text-foreground text-lg">{feature}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <a href="https://www.jvzoo.com/b/0/432307/10" target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                className="w-full text-xl py-8 font-bold shadow-xl shadow-primary/30 hover:shadow-2xl hover:shadow-primary/40 hover:scale-[1.02] transition-all duration-300"
              >
                Get Access Now
                <ArrowRight className="ml-3 h-7 w-7" />
              </Button>
            </a>
          </div>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            You remain in full control. Execution can be stopped at any time via Telegram.
          </p>
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Comparable execution software typically requires monthly fees or custody access.
        </p>
      </div>
    </section>
  )
}
