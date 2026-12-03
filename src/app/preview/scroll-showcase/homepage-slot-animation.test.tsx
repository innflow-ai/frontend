import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HomepageSlotAnimation } from "./homepage-slot-animation";

describe("homepage slot animations", () => {
  it("renders the slot specific UI across all 17 replacements", () => {
    const titles = [
      "Choose what it can use",
      "Keep the brief in view",
      "Follow the work in progress",
      "Step in at a decision",
      "Review the finished work",
      "Schedule",
      "Trigger",
      "Advanced automation",
      "Resume after approval",
      "Give a project its own channel",
      "Bring an agent into the thread",
      "Keep side conversations connected",
      "Find the decision later",
      "Show it a browser task",
      "Send it to the right record",
      "Prepare a form for review",
      "Check what came back",
    ];

    titles.forEach((title, index) => {
      const { unmount } = render(
        <HomepageSlotAnimation
          number={index < 5 ? [2, 1, 4, 5, 6][index] : index + 2}
          playing={false}
        />,
      );
      expect(screen.getByText(title)).toBeInTheDocument();
      expect(screen.getByText("Working")).toBeInTheDocument();
      unmount();
    });
  });

  it("keeps playback paused until the artwork is in view", () => {
    const { container } = render(
      <HomepageSlotAnimation number={7} playing={false} />,
    );
    expect(
      container.querySelector('[data-playing="false"]'),
    ).toBeInTheDocument();
  });
});
