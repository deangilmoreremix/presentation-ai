import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, FileDown, LayoutTemplate, Sparkles } from "lucide-react";
import { FREE_PPT_TEMPLATE_CDN } from "@/lib/presentation/free-ppt-templates";

const FEATURES = [
  { icon: Sparkles, text: "Generate a full deck from a single prompt" },
  { icon: LayoutTemplate, text: "595 ready-made PPT templates, 6,600+ slides" },
  { icon: FileDown, text: "Edit, present and export to PowerPoint" },
];

// A few template covers for the brand panel (hosted on the allowed template CDN).
const COLLAGE = [
  "ai-product-launch-slides",
  "agricultural-venture-pitch-deck",
  "airline-launch-strategy-slides",
  "acid-brutalist-ai-startup-slides",
].map((slug) => `${FREE_PPT_TEMPLATE_CDN}/${slug}/00.jpg`);

function Brand({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-center gap-2.5 font-semibold ${className}`}>
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
        <Sparkles className="h-5 w-5" />
      </span>
      <span className="text-lg tracking-tight">Smart Presentations</span>
    </Link>
  );
}

type AuthShellProps = {
  children: ReactNode;
  /** "split" shows the brand panel (sign-in/up); "app" is a slim top bar for account pages. */
  variant?: "split" | "app";
};

export function AuthShell({ children, variant = "split" }: AuthShellProps) {
  if (variant === "app") {
    return (
      <div className="min-h-screen bg-muted/30">
        <header className="flex items-center justify-between border-b bg-background px-4 py-3 sm:px-6">
          <Brand />
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to app
          </Link>
        </header>
        <main className="flex justify-center px-4 py-8 sm:py-12">{children}</main>
      </div>
    );
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <aside className="relative hidden overflow-hidden bg-primary text-primary-foreground lg:flex lg:flex-col lg:justify-between lg:p-12">
        <Brand className="text-primary-foreground" />
        <div className="relative z-10 max-w-md space-y-8">
          <div className="space-y-3">
            <h1 className="text-4xl font-semibold leading-tight tracking-tight">
              Create, edit and present decks with AI.
            </h1>
            <p className="text-primary-foreground/70">
              Start from a prompt or one of hundreds of designed templates, then make it yours.
            </p>
          </div>
          <ul className="space-y-3">
            {FEATURES.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-sm">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-foreground/10">
                  <Icon className="h-4 w-4" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative z-10 grid grid-cols-2 gap-3">
          {COLLAGE.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={src}
              src={src}
              alt=""
              loading="lazy"
              className={`aspect-video w-full rounded-lg object-cover shadow-lg ring-1 ring-primary-foreground/15 ${
                i % 2 === 1 ? "translate-y-3" : ""
              }`}
            />
          ))}
        </div>
      </aside>

      <main className="flex flex-col bg-background">
        <div className="px-4 pt-6 sm:px-6 lg:hidden">
          <Brand />
        </div>
        <div className="flex flex-1 items-center justify-center px-4 py-8 sm:px-6">{children}</div>
      </main>
    </div>
  );
}
