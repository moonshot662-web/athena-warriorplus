import { Button } from "@/components/ui/button"
import { Key, Link, Zap, ArrowRight } from "lucide-react"

const steps = [
  {
    icon: Key,
    number: "1",
    title: "License Activation",
    description:
      "After purchase, you receive a unique software license key. Activation is completed directly inside Telegram.",
  },
  {
    icon: Link,
    number: "2",
    title: "Binance API Connection",
    description:
      "You connect your Binance account using API keys with spot trading permission only. Withdrawals remain disabled.",
  },
  {
    icon: Zap,
    number: "3",
    title: "Automated Execution",
    description:
      "Once enabled, the software monitors market data, executes trades automatically, applies internal risk limits, and sends system notifications via Telegram.",
  },
]

export function HowItWorksSection() {
  return (
    <section className="px-6 py-28 md:py-36 bg-gradient-to-b from-card/50 via-card/30 to-background">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl text-center">
          How It Works
        </h2>

        <div className="mt-18 grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative rounded-2xl border border-white/15 bg-white/[0.07] backdrop-blur-xl p-10 shadow-2xl shadow-black/25 hover:shadow-primary/15 hover:border-primary/30 hover:bg-white/10 transition-all duration-300"
            >
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/20 text-primary font-bold text-xl shadow-lg shadow-primary/25">
                  {step.number}
                </div>
                <step.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mb-4 text-xl font-semibold text-foreground">{step.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-18 text-center">
          <a href="https://www.jvzoo.com/b/0/432307/10" target="_blank" rel="noopener noreferrer">
            <Button
              size="lg"
              className="text-xl px-12 py-8 font-bold shadow-xl shadow-primary/30 hover:shadow-2xl hover:shadow-primary/40 hover:scale-105 transition-all duration-300"
            >
              Activate Your Software License
              <ArrowRight className="ml-3 h-7 w-7" />
            </Button>
          </a>
        </div>
      </div>
    </section>
  )
}
