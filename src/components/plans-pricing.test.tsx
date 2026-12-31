import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { act } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { saleCampaign } from "@/config/website-announcement";
import { PlansPricing } from "./plans-pricing";

afterEach(cleanup);
const card = (name: string) =>
  screen.getByRole("article", { name: `${name} plan` });

it("updates card and comparison prices with the billing term", async () => {
  const user = userEvent.setup();
  render(<PlansPricing />);
  const pro = screen.getByRole("columnheader", { name: /Pro/ });
  expect(card("Pro")).toHaveTextContent("$35.99/month");
  expect(card("Pro")).toHaveTextContent("$431.88 billed yearly");
  expect(card("Business")).toHaveTextContent("$1,799.88 billed yearly");
  expect(pro).toHaveTextContent("$35.99/month");
  await user.click(screen.getByRole("radio", { name: "Monthly" }));
  expect(card("Pro")).toHaveTextContent("$39.99/month");
  expect(card("Business")).toHaveTextContent("$197.99/month");
  expect(pro).toHaveTextContent("$39.99/month");
});

it("shows regular prices once the New Year sale has ended", () => {
  const { offer } = saleCampaign;
  if (!offer) throw new Error("Expected a sale offer");
  vi.useFakeTimers();
  try {
    vi.setSystemTime(new Date(Date.parse(offer.targetTime) - 1000));
    render(<PlansPricing offer={offer} />);
    act(() => vi.advanceTimersByTime(1000));
    expect(card("Pro")).toHaveTextContent("$35.99/month");
    expect(card("Pro")).toHaveTextContent("$431.88 billed yearly");
    expect(card("Pro")).not.toHaveTextContent("NEWYEAR");
    fireEvent.click(screen.getByRole("radio", { name: "Monthly" }));
    expect(card("Pro")).toHaveTextContent("$39.99/month");
  } finally {
    vi.useRealTimers();
  }
});

it("compares every plan and names included features for assistive technology", () => {
  render(<PlansPricing />);
  const cells = (name: string) =>
    within(screen.getByRole("row", { name: new RegExp(`^${name}`) }))
      .getAllByRole("cell")
      .map((cell) => cell.textContent);
  expect(cells("Exclusive AI models")).toEqual([
    "Not included",
    "Not included",
    "Included",
    "Included",
  ]);
  expect(cells("Dedicated cloud computers")).toEqual([
    "Not included",
    "Eligible",
    "Eligible",
    "Eligible",
  ]);
  expect(
    screen.getByRole("link", { name: "Talk to sales" }),
  ).toBeInTheDocument();
});
