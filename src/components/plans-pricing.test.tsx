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
  expect(card("Pro")).toHaveTextContent("$14.99/month");
  expect(card("Pro")).toHaveTextContent("$179.88 billed yearly");
  expect(card("Business")).toHaveTextContent("$1,799.88 billed yearly");
  expect(pro).toHaveTextContent("$14.99/month");
  await user.click(screen.getByRole("radio", { name: "Monthly" }));
  expect(card("Pro")).toHaveTextContent("$19.99/month");
  expect(card("Business")).toHaveTextContent("$197.99/month");
  expect(pro).toHaveTextContent("$19.99/month");
});

it("states the offer conditions and restores regular prices at expiry", () => {
  const { offer } = saleCampaign;
  if (!offer) throw new Error("Expected a sale offer");
  vi.useFakeTimers();
  try {
    vi.setSystemTime(new Date(Date.parse(offer.targetTime) - 1000));
    render(<PlansPricing offer={offer} />);
    expect(card("Pro").querySelector("s")).toBeNull();
    expect(card("Pro")).not.toHaveTextContent("% off");
    expect(card("Business").querySelector("s")).toBeNull();
    expect(card("Pro")).toHaveTextContent("$11.24/month");
    fireEvent.click(screen.getByRole("radio", { name: "Monthly" }));
    expect(card("Pro").querySelector("s")).toBeNull();
    expect(card("Pro")).toHaveTextContent("$14.99/month");
    fireEvent.click(screen.getByRole("radio", { name: /Yearly/ }));
    expect(card("Pro")).toHaveTextContent("$134.91 billed yearly");
    expect(card("Pro")).toHaveTextContent(
      `New Year’s price with code ${offer.promoCode}: $134.91/year for as long as you stay subscribed. Without the code, $179.88/year. Goes up to $431.88/year for new subscribers on January 5.`,
    );
    act(() => vi.advanceTimersByTime(1000));
    expect(card("Pro")).toHaveTextContent("$14.99/month");
    expect(card("Pro")).not.toHaveTextContent("NEWYEAR");
    expect(card("Pro").querySelector("s")).toBeNull();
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
