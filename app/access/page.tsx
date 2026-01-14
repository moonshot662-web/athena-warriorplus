import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export default function AccessPage() {
  const botLink = "https://t.me/AthBinBot?start=ATH-75FDEF1E85492589"

  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-background text-foreground flex items-center justify-center px-6 py-14 pt-24">
        <div className="w-full max-w-3xl">
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-8 shadow-2xl">
            <p className="text-sm text-muted-foreground">Purchase Confirmed</p>

            <h1 className="mt-2 text-3xl md:text-4xl font-bold text-balance">
              Access Activated — You're Ready to Start
            </h1>

            <p className="mt-4 text-muted-foreground leading-relaxed">
              Thank you for your purchase of <strong className="text-foreground">Athena Spot Engine</strong>. Your
              access is delivered via Telegram.
            </p>

            <div className="mt-6 rounded-xl border border-white/10 bg-black/30 backdrop-blur-sm p-5">
              <h2 className="text-lg font-semibold">Step 1 — Open the Telegram Bot</h2>
              <p className="mt-2 text-muted-foreground">
                Click the button below. Telegram will open and your license will be applied automatically.
              </p>

              <a
                href={botLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center w-full rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-4 font-semibold transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:scale-[1.02]"
              >
                Open Athena Bot on Telegram →
              </a>

              <p className="mt-3 text-xs text-muted-foreground/70">
                If the button does not open, copy and paste this link into your browser:
                <br />
                <span className="break-all text-primary/80">{botLink}</span>
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-5">
                <h3 className="font-semibold">Step 2 — Press Start</h3>
                <p className="mt-2 text-muted-foreground">
                  Inside Telegram, press <strong className="text-foreground">Start</strong>. Your license will be
                  detected and saved.
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-5">
                <h3 className="font-semibold">Step 3 — Bot Ready</h3>
                <p className="mt-2 text-muted-foreground">
                  Once activated, you can control execution directly from Telegram.
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-5">
              <h3 className="font-semibold">Important Notes</h3>
              <ul className="mt-2 text-muted-foreground list-disc pl-5 space-y-1">
                <li>This is a technical execution software tool (not a signal service).</li>
                <li>Spot trading only. No leverage. No futures.</li>
                <li>Binance API should be created with withdrawals disabled.</li>
              </ul>
            </div>

            <div className="mt-8 text-xs text-muted-foreground/60">
              Disclaimer: This software is provided for technical and educational purposes only and does not constitute
              financial advice. Cryptocurrency trading involves risk and may result in loss of capital.
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
