import { MessageCircle, Play, Settings, BarChart3, Activity } from "lucide-react"
import Image from "next/image"

const features = [
  { icon: Play, text: "Start or stop execution instantly" },
  { icon: Settings, text: "Adjust trade allocation amounts" },
  { icon: BarChart3, text: "View execution statistics" },
  { icon: Activity, text: "Monitor daily system activity" },
]

export function TelegramControlSection() {
  return (
    <section className="relative px-6 py-28 md:py-36 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/photo-5130075085317278599-y.jpg')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-background/60 via-background/65 to-background/70" />

      <div className="relative mx-auto max-w-5xl">
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/20 shadow-lg shadow-primary/25">
            <MessageCircle className="h-7 w-7 text-primary" />
          </div>
        </div>
        <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl text-center">
          Full Control via Telegram
        </h2>

        <div className="mt-14 grid gap-14 lg:grid-cols-2 items-center">
          {/* Features list */}
          <div>
            <ul className="grid gap-5">
              {features.map((feature, index) => (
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

            <div className="mt-10 space-y-2 pl-2">
              <p className="text-sm text-muted-foreground">No dashboards.</p>
              <p className="text-sm text-muted-foreground">No external platforms.</p>
              <p className="text-sm text-muted-foreground">No third-party access.</p>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="relative">
              {/* Device frame with premium styling */}
              <div className="relative rounded-[2rem] border-2 border-white/20 bg-black/50 backdrop-blur-md p-4 shadow-2xl shadow-black/50">
                {/* Inner glow */}
                <div className="absolute -inset-1 bg-gradient-to-b from-primary/10 to-transparent rounded-[2.5rem] blur-xl -z-10" />

                {/* Screen bezel */}
                <div className="rounded-[1.5rem] overflow-hidden bg-black shadow-inner">
                  {/* Status bar */}
                  <div className="bg-black px-5 py-2.5 flex justify-between items-center border-b border-white/10">
                    <span className="text-white/70 text-xs font-medium">9:41</span>
                    <div className="flex gap-1.5">
                      <div className="w-4 h-2.5 rounded-sm bg-white/50" />
                      <div className="w-4 h-2.5 rounded-sm bg-white/50" />
                      <div className="w-7 h-2.5 rounded-sm bg-white/50" />
                    </div>
                  </div>
                  <Image
                    src="/images/telegram-control-interface.jpg"
                    alt="Example Telegram Control Interface"
                    width={340}
                    height={500}
                    className="w-full h-auto"
                  />
                </div>
              </div>
              {/* Label */}
              <div className="mt-6 text-center">
                <p className="text-sm text-foreground/80 font-medium">Example Telegram Control Interface</p>
                <p className="text-xs text-muted-foreground mt-1">Visual demonstration of software controls</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
