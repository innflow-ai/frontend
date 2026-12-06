import { act, cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { StoryboardArtwork } from "./storyboard-artwork";

const controls = vi.hoisted(() => ({ inView: false, reduced: false }));
vi.mock("motion/react", () => ({
  useInView: () => controls.inView,
  useReducedMotion: () => controls.reduced,
}));
vi.mock("next/dynamic", () => ({ default: () => () => null }));
vi.mock("next/image", () => ({
  default: ({
    fill: _fill,
    sizes: _sizes,
    ...props
  }: React.ImgHTMLAttributes<HTMLImageElement> & {
    fill?: boolean;
    sizes?: string;
  }) => (
    // biome-ignore lint/performance/noImgElement: Image test double.
    <img {...props} alt="" />
  ),
}));

const originalVideo = {
  number: 3,
  title: "Give your team a task to finish.",
  src: "/brand/homepage/agent-activity-three-rows.mp4",
  poster: "/brand/homepage/agent-activity-three-rows.webp",
};

beforeEach(() => {
  controls.inView = false;
  controls.reduced = false;
});
afterEach(cleanup);

it("plays a replacement composition only while visible in an active tab", () => {
  const storyboard = { number: 14, title: "Find the decision later" };
  const view = render(<StoryboardArtwork storyboard={storyboard} />);
  const artwork = view.container.querySelector('[data-storyboard="14"]');
  const stage = view.container.querySelector('[data-slot="14"]');

  expect(artwork).toHaveAttribute(
    "data-storyboard-source",
    "homepage-animation",
  );
  expect(stage).toHaveAttribute("data-playing", "false");

  controls.inView = true;
  view.rerender(<StoryboardArtwork storyboard={storyboard} />);
  expect(view.container.querySelector('[data-slot="14"]')).toHaveAttribute(
    "data-playing",
    "true",
  );

  controls.inView = false;
  view.rerender(<StoryboardArtwork storyboard={storyboard} />);
  const hidden = vi.spyOn(document, "hidden", "get").mockReturnValue(true);
  act(() => document.dispatchEvent(new Event("visibilitychange")));
  expect(view.container.querySelector('[data-slot="14"]')).toHaveAttribute(
    "data-playing",
    "false",
  );
  hidden.mockRestore();
});

it("preserves the original first Bot mode MP4 and reduced motion poster", () => {
  const view = render(<StoryboardArtwork storyboard={originalVideo} />);
  const artwork = view.container.querySelector('[data-storyboard="3"]');

  expect(artwork).not.toHaveAttribute(
    "data-storyboard-source",
    "homepage-animation",
  );
  expect(view.container.querySelector("img")).toHaveAttribute(
    "src",
    originalVideo.poster,
  );
  expect(view.container.querySelector("video")).not.toBeInTheDocument();

  controls.inView = true;
  view.rerender(<StoryboardArtwork storyboard={originalVideo} />);
  expect(view.container.querySelector("video")).toHaveAttribute(
    "src",
    originalVideo.src,
  );

  controls.reduced = true;
  view.rerender(<StoryboardArtwork storyboard={originalVideo} />);
  expect(view.container.querySelector("video")).not.toBeInTheDocument();
});
