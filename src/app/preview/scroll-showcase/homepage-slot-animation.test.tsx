import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HomepageSlotAnimation } from "./homepage-slot-animation";

describe("homepage slot animations", () => {
  it("renders slot specific compositions without filler across all 17 replacements", () => {
    const slots: [number, string][] = [
      [2, "Task access"],
      [1, "Summarize key trends using the Q3 numbers."],
      [4, "Source review"],
      [5, "Send the reply to the vendor?"],
      [6, "Weekly account summary"],
      [7, "Every Monday"],
      [8, "New form submission"],
      [9, "When a request is ready"],
      [10, "Review"],
      [11, "launch-plan"],
      [12, "@Researcher"],
      [13, "Follow-up thread"],
      [14, "pricing decision"],
      [15, "Activity report"],
      [16, "Order 1042"],
      [17, "Ready for review"],
      [18, "Weekly export"],
    ];

    slots.forEach(([number, distinctiveText]) => {
      const { unmount } = render(
        <HomepageSlotAnimation number={number} playing={false} />,
      );
      expect(document.body.textContent).toContain(distinctiveText);
      expect(screen.queryByText("Working")).not.toBeInTheDocument();
      expect(
        screen.queryByText("Context kept in view"),
      ).not.toBeInTheDocument();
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

  it("keeps personal inbox off while granting three task sources", () => {
    const { container } = render(
      <HomepageSlotAnimation number={2} playing={false} />,
    );
    const toggles = [...container.querySelectorAll("[data-on]")];

    expect(toggles).toHaveLength(4);
    expect(
      toggles
        .slice(0, 3)
        .every((toggle) => toggle.getAttribute("data-on") === "true"),
    ).toBe(true);
    expect(toggles[3]).toHaveAttribute("data-on", "false");
  });

  it("uses the Computer reference cursor and keeps the form unsubmitted", () => {
    const { container } = render(
      <HomepageSlotAnimation number={17} playing={false} />,
    );

    expect(container).toHaveTextContent("Project update");
    expect(container).toHaveTextContent("Selected ✓");
    expect(
      container.querySelector('img[src*="browser-actions-cursor.svg"]'),
    ).not.toBeNull();
    expect(
      container.querySelector('img[src*="browser-actions-agent.svg"]'),
    ).not.toBeNull();
    expect(container.querySelector("button[disabled]")).toBeDisabled();
  });

  it("resolves the export owner field without duplicating report data", () => {
    const { container } = render(
      <HomepageSlotAnimation number={18} playing={false} />,
    );

    expect(container.querySelectorAll("[data-step]")).toHaveLength(3);
    expect(container).toHaveTextContent("Owner added ✓");
    expect(container).not.toHaveTextContent("Planner");
  });
});
