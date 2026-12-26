import { cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { PricingAgentIcons } from "./pricing-agent-icons";

const controls = vi.hoisted(() => ({ inView: false, reduced: false }));
vi.mock("motion/react", () => ({
  useInView: () => controls.inView,
  useReducedMotion: () => controls.reduced,
}));
vi.mock("@rive-app/react-webgl2", () => ({
  Alignment: { Center: "center" },
  Fit: { Contain: "contain" },
  Layout: class {},
  RuntimeLoader: { setWasmUrl: vi.fn(), setWasmFallbackUrl: vi.fn() },
  useRive: ({ src }: { src: string }) => ({
    rive: null,
    RiveComponent: () => <canvas data-src={src} />,
  }),
}));
vi.mock("next/image", () => ({
  default: ({
    priority: _priority,
    ...props
  }: React.ImgHTMLAttributes<HTMLImageElement> & { priority?: boolean }) => (
    // biome-ignore lint/performance/noImgElement: Image test double.
    <img {...props} alt="" />
  ),
}));

beforeEach(() => {
  window.matchMedia = vi.fn().mockReturnValue({ matches: false });
  controls.inView = false;
  controls.reduced = false;
});
afterEach(cleanup);

it("shows the six agent posters and the Innflow icon as decoration", () => {
  const { container } = render(<PricingAgentIcons />);
  expect(container.firstElementChild).toHaveAttribute("aria-hidden", "true");
  expect(container.querySelectorAll("[data-agent]")).toHaveLength(6);
  expect(container.querySelectorAll("img")).toHaveLength(7);
  expect(container.querySelector("canvas")).toBeNull();
});

it("loads the Rive agents only once on screen, and never with reduced motion", () => {
  const view = render(<PricingAgentIcons />);
  controls.reduced = true;
  controls.inView = true;
  view.rerender(<PricingAgentIcons />);
  expect(view.container.querySelector("canvas")).toBeNull();
  controls.reduced = false;
  view.rerender(<PricingAgentIcons />);
  const sources = [...view.container.querySelectorAll("canvas")].map((c) =>
    c.getAttribute("data-src"),
  );
  expect(sources).toEqual([
    "/brand/agents/pricing/leaf-agent.riv",
    "/brand/agents/pricing/berry-agent.riv",
    "/brand/agents/pricing/cloud-agent.riv",
    "/brand/agents/pricing/head-agent.riv",
    "/brand/agents/pricing/droplet-agent.riv",
    "/brand/agents/pricing/acorn-agent.riv",
  ]);
});
