import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative px-6 py-36 md:py-44 lg:py-52 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/photo-5130075085317278597-y.jpg')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/55 to-background/70" />

      <div className="relative mx-auto max-w-5xl text-center">
        <div className="flex justify-center mb-8">
          <Image
            src="/images/athena-logo.png"
            alt="Athena Spot Engine Logo"
            width={320}
            height={320}
            className="h-72 w-72 md:h-80 md:w-80 object-contain drop-shadow-lg"
          />
        </div>
        <h1 className="text-5xl font-bold tracking-tight text-foreground md:text-7xl lg:text-8xl text-balance drop-shadow-lg">
          Athena Spot Engine
        </h1>
        <p className="mt-8 text-xl text-primary font-semibold md:text-2xl lg:text-3xl drop-shadow-md">
          Automated Binance Spot Trading Software
        </p>
        <p className="mt-10 text-lg text-muted-foreground md:text-xl lg:text-2xl">
          Built for rule-based execution and controlled risk exposure
        </p>
        <p className="mt-10 max-w-2xl mx-auto text-muted-foreground leading-relaxed text-lg md:text-xl">
          Athena Spot Engine is a technical execution software that automates spot trade execution on Binance using
          predefined internal rules and non-custodial API access.
        </p>
        <div className="mt-16">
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
        <p className="mt-8 text-sm text-muted-foreground">One-time payment • No subscriptions • Spot trading only</p>
      </div>
    </section>
  )
}
