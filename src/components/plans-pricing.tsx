"use client";

import Image from "next/image";
import { type CSSProperties, useEffect, useState } from "react";
import { maxAnnualSavingsPercent, pricingCatalog } from "@/config/pricing";
import { siteConfig } from "@/config/site";
import type { WebsiteAnnouncement } from "@/config/website-announcement";
import {
  discountedProRates,
  enterpriseNote,
  groups,
  money,
  planDescriptions,
  questionsFor,
  toolGroups,
} from "./baselane-pricing";
import { InnerPageShell } from "./inner-page-shell";
import styles from "./plans-pricing.module.css";
import { TrackedLink } from "./tracked-link";

const { free, pro, business } = pricingCatalog.plans;
const plans = Object.values(pricingCatalog.plans);
const cardPlans = [free, pro, business] as const;
type Plan = (typeof plans)[number];

// Centre point, size and tilt of each character in a 780 × 180 frame.
const agents = [
  { name: "leaf", x: 48, y: 124, size: 88, rotate: -10 },
  { name: "berry", x: 142, y: 70, size: 104, rotate: 8 },
  { name: "cloud", x: 254, y: 108, size: 120, rotate: -6 },
  { name: "head", x: 390, y: 88, size: 152, rotate: 0 },
  { name: "cloud-rose", x: 526, y: 108, size: 120, rotate: 6 },
  { name: "droplet", x: 638, y: 70, size: 104, rotate: -8 },
  { name: "acorn", x: 732, y: 124, size: 88, rotate: 10 },
];

const cardFeatures = {
  Basic: [
    `${free.monthlyCredits} monthly credits`,
    `${free.workspaces} workspace`,
    `${free.deployedWorkflows} deployed workflows`,
    `${free.tables} tables`,
  ],
  Pro: [
    `${pro.monthlyCredits} monthly credits`,
    `${pro.workspaces} workspaces`,
    `${pro.deployedWorkflows} deployed workflows`,
    "Premium workflow nodes",
  ],
  Business: [
    "Everything in Pro",
    `${business.monthlyCredits} monthly credits, unlimited workspaces and tables`,
  ],
};

const comparisonGroups = [
  ...groups.map((group) => ({
    label: group.label,
    rows: [
      ...group.rows.map(([label, key]) => ({
        label,
        values: plans.map((plan): string => plan[key]),
      })),
      ...(group.label === "Advanced capabilities"
        ? [
            {
              label: "Exclusive AI models",
              values: plans.map((plan): string => plan.exclusiveAiModels),
            },
          ]
        : []),
    ],
  })),
  ...toolGroups.map((group) => ({
    label: group.label,
    rows: group.rows.map(([label, basic, paid]) => ({
      label,
      values: plans.map((_, index): string => (index === 0 ? basic : paid)),
    })),
  })),
];

function Asset({
  name,
  size,
  className,
}: {
  name: string;
  size: number;
  className?: string;
}) {
  return (
    // biome-ignore lint/performance/noImgElement: Exact local SVG exported from the design.
    <img
      className={className}
      src={`/pricing/plans/${name}.svg`}
      alt=""
      width={size}
      height={size}
    />
  );
}

function PlanLink({ plan, table = false }: { plan: Plan; table?: boolean }) {
  const enterprise = plan.name === "Enterprise";
  const label = enterprise
    ? "Talk to sales"
    : plan === free
      ? "Start free"
      : `Choose ${plan.name}`;
  return (
    <TrackedLink
      className={table ? styles.tableButton : styles.cardButton}
      data-plan={plan.name}
      destination={enterprise ? siteConfig.contactUrl : siteConfig.signupUrl}
      eventLabel={`pricing_${plan === free ? "free" : plan.name.toLowerCase()}_${enterprise ? "contact" : "signup"}`}
    >
      {label}
      {!table && plan !== free && (
        <Asset name={plan === pro ? "arrow-light" : "arrow-dark"} size={14} />
      )}
    </TrackedLink>
  );
}

function RegularPrice({ value }: { value?: string }) {
  if (!value) return null;
  return (
    <>
      <span className={styles.srOnly}> Regular price </span>
      <s className={styles.regular}>{value}</s>
    </>
  );
}

function ComparisonValue({ value }: { value: string }) {
  if (value === "Yes")
    return (
      <>
        <Asset name="table-check" size={16} className={styles.tableCheck} />
        <span className={styles.srOnly}>Included</span>
      </>
    );
  if (value === "No")
    return <span className={styles.srOnly}>Not included</span>;
  return value;
}

export function PlansPricing({
  offer,
}: {
  offer?: WebsiteAnnouncement["offer"];
} = {}) {
  const [annual, setAnnual] = useState(true);
  const [expiredAt, setExpiredAt] = useState<string>();
  // Return to regular prices when the offer ends, including in restored tabs.
  useEffect(() => {
    if (!offer) return;
    const end = Date.parse(offer.targetTime);
    const expire = () => {
      if (Date.now() >= end) setExpiredAt(offer.targetTime);
    };
    const timer = window.setTimeout(expire, Math.max(0, end - Date.now()));
    window.addEventListener("pageshow", expire);
    document.addEventListener("visibilitychange", expire);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pageshow", expire);
      document.removeEventListener("visibilitychange", expire);
    };
  }, [offer]);

  const promotion =
    offer?.discountPercent && offer.targetTime !== expiredAt
      ? offer
      : undefined;
  const proRates = promotion?.discountPercent
    ? discountedProRates(promotion.discountPercent, promotion.proYearlyPrice)
    : pro;
  const price = (plan: Plan) => {
    const rates = plan === pro ? proRates : plan;
    return money(annual ? rates.commitmentMonthlyPrice : rates.monthlyPrice);
  };
  // The price before the sale, shown crossed out while the offer runs.
  const regularPrice = (plan: Plan) =>
    promotion && plan === pro
      ? money(annual ? pro.commitmentMonthlyPrice : pro.monthlyPrice)
      : undefined;
  const billingTerm = (plan: Plan) => {
    if (plan === free) return "No payment required";
    if (!("commitmentValue" in plan)) return "Custom agreement";
    const rates = plan === pro ? proRates : plan;
    return annual
      ? `${money(rates.commitmentValue)} billed yearly`
      : "Billed monthly";
  };

  return (
    <InnerPageShell>
      <div className={styles.page}>
        <section className={styles.hero} aria-labelledby="pricing-title">
          <div className={styles.agents} aria-hidden="true">
            {agents.map(({ name, x, y, size, rotate }) => (
              <Image
                key={name}
                src={`/pricing/plans/agent-${name}.png`}
                alt=""
                width={304}
                height={304}
                style={
                  {
                    "--x": `${((x - size / 2) / 780) * 100}%`,
                    "--y": `${((y - size / 2) / 180) * 100}%`,
                    "--w": `${(size / 780) * 100}%`,
                    "--r": `${rotate}deg`,
                  } as CSSProperties
                }
              />
            ))}
          </div>
          <h1 id="pricing-title">A plan for the way your team works.</h1>
          <fieldset className={styles.billing}>
            <legend className={styles.srOnly}>Billing term</legend>
            <label>
              <input
                type="radio"
                name="billing"
                value="monthly"
                checked={!annual}
                onChange={() => setAnnual(false)}
              />
              Monthly
            </label>
            <label>
              <input
                type="radio"
                name="billing"
                value="annual"
                checked={annual}
                onChange={() => setAnnual(true)}
              />
              Yearly <span>(up to {maxAnnualSavingsPercent}% off)</span>
            </label>
          </fieldset>
          <div className={styles.cards}>
            {cardPlans.map((plan) => (
              <article
                key={plan.name}
                id={`plan-${plan.name.toLowerCase()}`}
                className={styles.card}
                data-plan={plan.name}
                aria-label={`${plan.name} plan`}
              >
                <div className={styles.cardTitle}>
                  <h2>{plan.name}</h2>
                  {promotion && plan === pro && (
                    <b className={styles.discount}>
                      {promotion.discountPercent}% off
                    </b>
                  )}
                  {plan === pro && <span>Recommended</span>}
                </div>
                <p className={styles.audience}>{planDescriptions[plan.name]}</p>
                <div
                  className={styles.price}
                  aria-live="polite"
                  aria-atomic="true"
                >
                  <p>
                    <strong>{price(plan)}</strong>
                    {plan !== free && <span>/month</span>}
                    <RegularPrice value={regularPrice(plan)} />
                  </p>
                  <p className={styles.term}>{billingTerm(plan)}</p>
                </div>
                <PlanLink plan={plan} />
                {promotion && plan === pro && (
                  <p className={styles.offer}>
                    {promotion.discountPercent}% off with code{" "}
                    <strong>{promotion.promoCode}</strong>. After the offer,{" "}
                    {annual
                      ? `${money(pro.commitmentValue)}/year`
                      : `${money(pro.monthlyPrice)}/month`}
                    .
                  </p>
                )}
                <ul className={styles.features}>
                  {cardFeatures[plan.name].map((feature) => (
                    <li key={feature}>
                      <Asset name="check" size={17} />
                      {feature}
                    </li>
                  ))}
                </ul>
                {plan !== free && (
                  <div className={styles.apps}>
                    {/* biome-ignore lint/performance/noImgElement: Exact local SVG exported from the design. */}
                    <img
                      src="/pricing/plans/apps.svg"
                      alt="Works with Slack, Gmail, Notion, Outlook, GitHub, Google Calendar and Figma"
                    />
                  </div>
                )}
              </article>
            ))}
          </div>
          <p className={styles.note}>
            <Image
              src="/pricing/plans/note.jpg"
              alt=""
              width={24}
              height={24}
              unoptimized
            />
            <span>
              Start with one workflow.{" "}
              <em>Add credits and workspaces as your team grows.</em>
            </span>
          </p>
          <p className={styles.terms}>
            <span>Prices in USD</span>
            <span>
              <a href={siteConfig.contactUrl}>Get in touch</a> to discuss a
              custom Enterprise agreement.
            </span>
          </p>
        </section>

        <section
          id="compare-features"
          className={styles.comparison}
          aria-labelledby="comparison-title"
        >
          <h2 id="comparison-title">Compare Plans</h2>
          <section
            className={styles.tableScroll}
            aria-label="Plan feature comparison"
            // biome-ignore lint/a11y/noNoninteractiveTabindex: Keyboard access to horizontal comparison scrolling.
            tabIndex={0}
          >
            <table>
              <caption className={styles.srOnly}>
                Innflow plan comparison
              </caption>
              <thead>
                <tr>
                  <td />
                  {plans.map((plan) => (
                    <th
                      key={plan.name}
                      scope="col"
                      id={
                        plan.name === "Enterprise"
                          ? "plan-enterprise"
                          : undefined
                      }
                    >
                      <span className={styles.planName}>{plan.name}</span>
                      <span className={styles.planPrice}>
                        {price(plan)}
                        {plan.monthlyPrice ? "/month" : ""}
                      </span>
                      <PlanLink plan={plan} table />
                    </th>
                  ))}
                </tr>
              </thead>
              {comparisonGroups.map((group) => (
                <tbody key={group.label}>
                  <tr className={styles.groupRow}>
                    <th colSpan={plans.length + 1} scope="rowgroup">
                      <span>{group.label}</span>
                    </th>
                  </tr>
                  {group.rows.map((row) => (
                    <tr key={row.label}>
                      <th scope="row">{row.label}</th>
                      {row.values.map((value, index) => (
                        <td key={plans[index].name}>
                          <ComparisonValue value={value} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </section>
          <div className={styles.footnotes}>
            {toolGroups.map((group) => (
              <p key={group.label}>{group.note}</p>
            ))}
            <p>
              {enterpriseNote} Connected tools require the relevant account
              permissions. Local computer access needs owner approval and the
              desktop app. Voice requires provider setup.
            </p>
          </div>
        </section>

        <section className={styles.faq} aria-labelledby="faq-title">
          <h2 id="faq-title">Frequently asked questions</h2>
          <h3>Plans &amp; Pricing</h3>
          <div className={styles.questions}>
            {questionsFor(proRates).map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <Asset name="plus" size={14} />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </InnerPageShell>
  );
}
