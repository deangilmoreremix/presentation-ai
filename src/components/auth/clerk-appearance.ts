import { shadcn } from "@clerk/ui/themes";

/**
 * One Clerk look for every auth, profile and organization page. Colors come
 * from the app's CSS tokens so light and dark mode follow the app theme.
 */
export const clerkAppearance = {
  theme: shadcn,
  variables: {
    colorPrimary: "hsl(var(--primary))",
    colorPrimaryForeground: "hsl(var(--primary-foreground))",
    colorBackground: "hsl(var(--background))",
    colorForeground: "hsl(var(--foreground))",
    colorMutedForeground: "hsl(var(--muted-foreground))",
    colorInput: "hsl(var(--background))",
    colorBorder: "hsl(var(--border))",
    borderRadius: "0.625rem",
    fontFamily: "inherit",
  },
  // "!" overrides Clerk's own element styles, which otherwise win over these classes
  // (they left the button text and input borders invisible).
  elements: {
    rootBox: "w-full",
    cardBox: "w-full max-w-[26rem] !shadow-none !border !border-border !bg-background !rounded-2xl",
    card: "!shadow-none !bg-transparent",
    headerTitle: "text-2xl font-semibold tracking-tight",
    headerSubtitle: "text-muted-foreground",
    formButtonPrimary: "!bg-primary !text-primary-foreground hover:!bg-primary/90 !shadow-none",
    formFieldInput: "!border !border-input !bg-background",
    otpCodeFieldInput: "!border !border-input !bg-background",
    // Leave / delete organization and delete account: red outlined buttons
    profileSectionPrimaryButton__organizationDanger:
      "!text-destructive dark:!text-red-400 !border !border-destructive/40 dark:!border-red-400/40 !bg-transparent !rounded-lg !px-3.5 !py-1.5 !font-medium !shadow-none hover:!bg-destructive/10 hover:!border-destructive/60",
    profileSectionPrimaryButton__danger:
      "!text-destructive dark:!text-red-400 !border !border-destructive/40 dark:!border-red-400/40 !bg-transparent !rounded-lg !px-3.5 !py-1.5 !font-medium !shadow-none hover:!bg-destructive/10 hover:!border-destructive/60",
    footerActionLink: "text-foreground font-medium underline underline-offset-4 hover:text-foreground/80",
  },
} as const;
