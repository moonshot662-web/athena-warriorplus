import Link from "next/link"
import Image from "next/image"
import { Mail, Send } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-card/30 px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/images/athena-logo.png"
                alt="Athena Spot Engine Logo"
                width={36}
                height={36}
                className="h-9 w-9 object-contain"
              />
              <span className="text-xl font-bold text-foreground">Athena Spot Engine</span>
            </Link>
            <p className="mt-3 text-sm text-muted-foreground">
              Technical execution software for automated Binance spot trading.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground">Quick Links</h3>
            <ul className="mt-3 space-y-2">
              <li>
                <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Support
                </Link>
              </li>
              <li>
                <a
                  href="https://www.jvzoo.com/b/0/432307/10"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Get Access
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-foreground">Contact Support</h3>
            <ul className="mt-3 space-y-3">
              <li>
                <a
                  href="mailto:support@athenaspot.pro"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  support@athenaspot.pro
                </a>
              </li>
              <li>
                <a
                  href="https://t.me/Djawben"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <Send className="h-4 w-4" />
                  Telegram Support
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 text-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Athena Spot Engine. All rights reserved. This software does not guarantee
            profits. Trading involves risk.
          </p>
        </div>
      </div>
    </footer>
  )
}
