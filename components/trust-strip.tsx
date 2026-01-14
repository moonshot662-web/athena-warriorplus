import { Shield, Bot, MessageCircle, Cpu, TrendingUp } from "lucide-react"

const trustItems = [
  {
    icon: Shield,
    text: "Non-custodial — funds remain on your Binance account",
  },
  {
    icon: Bot,
    text: "Fully automated execution software",
  },
  {
    icon: MessageCircle,
    text: "Telegram-based control interface",
  },
  {
    icon: Cpu,
    text: "Rule-driven execution engine",
  },
  {
    icon: TrendingUp,
    text: "Spot trading only (no leverage, no futures)",
  },
]

export function TrustStrip() {
  return (
    <section className="border-y border-border bg-card/50 px-6 py-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
          {trustItems.map((item, index) => (
            <div key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
              <item.icon className="h-4 w-4 text-primary" />
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
