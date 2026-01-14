import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Mail, MessageCircle, CheckCircle, Clock } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "Support & Contact | Athena Spot Engine",
  description:
    "Get help with licensing, activation, technical questions, or account access issues for Athena Spot Engine.",
}

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-background pt-16">
        {/* Header */}
        <section className="px-6 py-20 md:py-28">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
              Support & Contact
            </h1>
            <p className="mt-6 text-lg text-muted-foreground md:text-xl max-w-2xl mx-auto">
              For licensing, activation, technical questions, or account access issues, contact us using the options
              below.
            </p>
          </div>
        </section>

        {/* Contact Cards */}
        <section className="px-6 pb-16">
          <div className="mx-auto max-w-5xl grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* Email Support Card */}
            <div className="rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm p-8 shadow-lg">
              <div className="flex items-center gap-4 mb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">Email Support</h2>
              </div>
              <p className="text-sm text-muted-foreground mb-2">Email</p>
              <p className="text-foreground font-medium mb-6">support@athenaspot.pro</p>
              <a href="mailto:support@athenaspot.pro">
                <Button className="w-full">
                  <Mail className="mr-2 h-4 w-4" />
                  Email Support
                </Button>
              </a>
            </div>

            {/* Telegram Support Card */}
            <div className="rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm p-8 shadow-lg">
              <div className="flex items-center gap-4 mb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <MessageCircle className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">Telegram Support</h2>
              </div>
              <p className="text-sm text-muted-foreground mb-2">Telegram</p>
              <p className="text-foreground font-medium mb-6">@Djawben</p>
              <a href="https://t.me/Djawben" target="_blank" rel="noopener noreferrer">
                <Button className="w-full">
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Open Telegram
                </Button>
              </a>
            </div>

            {/* Activation Help Card */}
            <div className="rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm p-8 shadow-lg md:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-4 mb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <CheckCircle className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">Activation Checklist</h2>
              </div>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                  <span>Confirm your purchase is completed in JVZoo</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                  <span>Open the Telegram bot and press Start</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                  <span>Use Binance API keys with Spot enabled and Withdrawals disabled</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                  <span>If activation does not complete, contact support</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Response Time Note */}
        <section className="px-6 pb-16">
          <div className="mx-auto max-w-xl">
            <div className="rounded-xl border border-border/50 bg-card/30 backdrop-blur-sm p-6 text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Clock className="h-5 w-5 text-muted-foreground" />
                <h3 className="text-lg font-semibold text-foreground">Response Time</h3>
              </div>
              <p className="text-muted-foreground">Typical response time is within 12–24 hours.</p>
            </div>
          </div>
        </section>

        {/* Back to Home */}
        <section className="px-6 pb-16">
          <div className="mx-auto max-w-xl text-center">
            <Link href="/">
              <Button variant="outline">Back to Home</Button>
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
