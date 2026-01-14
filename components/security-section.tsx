import { Lock, KeyRound, Code, Server, ShieldCheck } from "lucide-react"

const securityFeatures = [
  { icon: Lock, text: "Encrypted API credential storage" },
  { icon: KeyRound, text: "Withdrawals disabled at API level" },
  { icon: Code, text: "Proprietary execution logic" },
  { icon: Server, text: "Isolated per-user environments" },
  { icon: ShieldCheck, text: "Server-side execution only" },
]

export function SecuritySection() {
  return (
    <section className="relative px-6 py-28 md:py-36 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/photo-5130075085317278599-y.jpg')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background/65 via-background/60 to-background/65" />

      <div className="relative mx-auto max-w-4xl">
        <div className="flex items-center justify-center mb-6">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/20 shadow-lg shadow-primary/25">
            <ShieldCheck className="h-7 w-7 text-primary" />
          </div>
        </div>
        <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl text-center">
          Security Architecture
        </h2>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {securityFeatures.map((feature, index) => (
            <li
              key={index}
              className="flex items-center gap-4 rounded-xl border border-white/15 bg-white/[0.08] backdrop-blur-xl p-6 shadow-xl shadow-black/25 hover:bg-white/12 hover:border-primary/20 transition-all duration-300"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/20">
                <feature.icon className="h-5 w-5 text-primary" />
              </div>
              <span className="text-foreground font-medium">{feature.text}</span>
            </li>
          ))}
        </ul>

        <p className="mt-12 text-center text-muted-foreground font-medium text-lg">
          The software never requests custody of funds.
        </p>
      </div>
    </section>
  )
}
