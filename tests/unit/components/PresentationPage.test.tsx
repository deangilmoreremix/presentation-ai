import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), refresh: vi.fn() }),
}));
vi.mock("@/provider/theme-provider", () => ({
  useAppTheme: () => ({ theme: "light", resolvedTheme: "light" }),
}));
vi.mock("@clerk/nextjs", () => ({
  useUser: () => ({ user: { firstName: "QA" }, isLoaded: true, isSignedIn: true }),
}));
vi.mock(
  "@/components/notebook/presentation/components/PresentationDashboard",
  () => ({ PresentationDashboard: () => <div>dashboard</div> }),
);

import PresentationPage from "@/app/presentation/page";

const KEY = "smart-presentations-onboarding-welcome-dismissed";

describe("/presentation welcome overlay", () => {
  beforeEach(() => localStorage.clear());

  it("shows the welcome overlay to first-time users and hides it after dismiss", () => {
    render(<PresentationPage />);
    expect(screen.getByText("Explore the Dashboard")).toBeTruthy();
    fireEvent.click(screen.getByText("Explore the Dashboard"));
    expect(screen.queryByText("Explore the Dashboard")).toBeNull();
    expect(localStorage.getItem(KEY)).toBe("true");
  });

  it("does not show the overlay once dismissed", () => {
    localStorage.setItem(KEY, "true");
    render(<PresentationPage />);
    expect(screen.queryByText("Explore the Dashboard")).toBeNull();
    expect(screen.getByText("dashboard")).toBeTruthy();
  });
});
