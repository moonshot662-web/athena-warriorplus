import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function FinalCtaSection() {
  return (
    <section className="bg-card/30 px-6 py-20 md:py-28">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          Activate Your Software License
        </h2>
        <p className="mt-4 text-muted-foreground">
          One-time payment • No subscriptions • Non-custodial • User-controlled
        </p>

        <div className="mt-10">
          <a href="https://www.jvzoo.com/b/0/432307/10" target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="text-base px-8 py-6 font-medium">
              Activate Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </a>
        </div>
      </div>
    </section>
  )
}
