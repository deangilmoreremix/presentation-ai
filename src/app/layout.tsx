import { ClerkProvider } from "@clerk/nextjs";
import { clerkAppearance } from "@/components/auth/clerk-appearance";
import TanStackQueryProvider from "@/provider/TanstackProvider";
import { ThemeProvider } from "@/provider/theme-provider";
import { TipProvider } from "@/components/onboarding/TipProvider";
import { GlobalGenerationManagers } from "@/components/notebook/GlobalGenerationManagers";
import { AppErrorBoundary } from "@/components/app-error-boundary";
import { Toaster } from "@/components/ui/sonner";
import {
  SetupRequired,
  getMissingRequiredEnv,
} from "@/components/setup/SetupRequired";
import "@/styles/globals.css";
import { type Metadata } from "next";
import { Inter } from "next/font/google";

// If loading a variable font, you don't need to specify the font weight
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Smart Presentations",
  description: "AI-powered smart presentation creation. Generate, edit, and present beautiful AI-powered slides in seconds.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // ClerkProvider (and every Clerk hook below it) throws without a
  // publishable key, which renders a blank page in production.
  // (Development uses Clerk keyless mode, so only enforce this in production.)
  if (
    process.env.NODE_ENV === "production" &&
    !process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
  ) {
    return (
      <html lang="en" suppressHydrationWarning>
        <body className={`${inter.className} antialiased`}>
          <SetupRequired missing={getMissingRequiredEnv()} />
        </body>
      </html>
    );
  }

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
        <ClerkProvider
          appearance={clerkAppearance}
          signInUrl="/sign-in"
          signUpUrl="/sign-up"
          signInFallbackRedirectUrl="/"
          signUpFallbackRedirectUrl="/"
          afterSignOutUrl="/"
        >
          <TanStackQueryProvider>
            <ThemeProvider>
              <TipProvider>
                <AppErrorBoundary>
                  {children}
                  <GlobalGenerationManagers />
                  <Toaster richColors position="top-center" />
                </AppErrorBoundary>
              </TipProvider>
            </ThemeProvider>
          </TanStackQueryProvider>
        </ClerkProvider>
      </body>
    </html>
  );
}
