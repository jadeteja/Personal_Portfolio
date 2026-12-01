import { describe, it, expect, vi } from "vitest";
import { act } from "react";
import { render } from "@testing-library/react";
import { Hero } from "@/components/sections/Hero";
import { Skills } from "@/components/sections/Skills";
import { Preloader } from "@/components/ui/Preloader";
import { PROJECTS } from "@/data/projects";

describe("Portfolio sections", () => {
  it("renders Hero with Jade Teja identity and CTAs", () => {
    const { getByText } = render(<Hero />);
    expect(getByText(/JADE/i)).toBeInTheDocument();
    expect(getByText(/SOFTWARE DEVELOPER/i)).toBeInTheDocument();
    expect(getByText(/EXPLORE MY WORK/i)).toBeInTheDocument();
    expect(getByText(/DOWNLOAD RESUME/i)).toBeInTheDocument();
  });

  it("renders Skills orbits and allows switching orbits", () => {
    const { getByText, getByRole } = render(<Skills />);
    expect(getByText(/MY TECHNOLOGICAL UNIVERSE/i)).toBeInTheDocument();
    const backendBtn = getByRole("button", { name: /Backend Technologies/i });
    act(() => {
      backendBtn.click();
    });
    expect(getByText("Spring Boot")).toBeInTheDocument();
  });

  it("contains all three project case studies", () => {
    expect(PROJECTS).toHaveLength(3);
    expect(PROJECTS.map((p) => p.slug)).toEqual([
      "hospital-management-system",
      "southcolours",
      "consultancy-job-portal",
    ]);
  });

  it("allows skipping intro in Preloader", () => {
    const onEnter = vi.fn();
    const { getByRole } = render(<Preloader onEnterWithSound={onEnter} />);
    const skipBtn = getByRole("button", { name: /SKIP INTRO/i });
    skipBtn.click();
    expect(sessionStorage.getItem("jt_intro_completed")).toBe("true");
  });
});
