import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { FeaturePageInk } from "@/components/feature-page-ink";
import { Check, ChevronDown } from "@/components/icons/mage";
import { JsonLd } from "@/components/json-ld";
import layout from "@/components/product-story-layout.module.css";
import { TrackedLink } from "@/components/tracked-link";
import type {
  OverviewLink,
  ProductOverview,
} from "@/content/product-overviews/types";
import { getPageFaqs } from "@/lib/faqs";
import { Mark } from "./demo";
import demo from "./demo.module.css";
import styles from "./product-overview-page.module.css";

function Stage({
  title,
  kind,
  children,
}: {
  title: string;
  kind: "hero" | "feature" | "showcase" | "capability";
  children: ReactNode;
}) {
  const density =
    kind === "capability" ? demo.dense : kind === "showcase" ? demo.wide : "";
  return (
    <figure
      className={`${layout.art} ${styles.stage} ${styles[kind]} ${demo.stage} ${density}`}
      role="img"
      aria-label={`Example Innflow screen: ${title}`}
    >
      {children}
    </figure>
  );
}

function Actions({ links, path }: { links: OverviewLink[]; path: string }) {
  return (
    <div className={layout.actions}>
      {links.map((link, index) => (
        <TrackedLink
          key={link.label}
          destination={link.href}
          eventLabel={`${path}_${index === 0 ? "primary" : "secondary"}`}
          data-site-cta={index === 0 ? "primary" : "secondary"}
        >
          {link.label}
        </TrackedLink>
      ))}
    </div>
  );
}

function Heading({
  id,
  parts: [strong, rest],
}: {
  id: string;
  parts: [string, string];
}) {
  return (
    <h2 id={id}>
      <strong>{strong}</strong> {rest}
    </h2>
  );
}

export async function ProductOverviewPage({
  page,
  children,
}: {
  page: ProductOverview;
  /** Live content for the library section, such as the skills list. */
  children?: ReactNode;
}) {
  const { story, showcase, grid, comparison, directory, options, library } =
    page;
  const faqs = await getPageFaqs(page.path, page.faqs);
  return (
    <main
      id="main-content"
      className={`${layout.page} ${styles.page}`}
      data-product-overview={page.path}
      style={{ "--wash": page.wash } as CSSProperties}
    >
      <FeaturePageInk />
      <section className={layout.hero} data-page-section="Hero">
        <h1>{page.title}</h1>
        <p>{page.description}</p>
        <Actions links={[page.primary, page.secondary]} path={page.path} />
        <div className={layout.heroMedia}>
          <Stage kind="hero" title={page.name}>
            {page.hero}
          </Stage>
        </div>
      </section>
      <section className={layout.spotlight} data-page-section="Feature story">
        <div>
          <h2>{story.title}</h2>
          <p>{story.body}</p>
        </div>
        <Stage kind="feature" title={story.title}>
          {story.demo}
        </Stage>
      </section>
      <section
        className={layout.showcase}
        data-page-section="Workspace showcase"
      >
        <div className={layout.showcaseCopy}>
          <h2>{showcase.title}</h2>
          <p>{showcase.body}</p>
        </div>
        <Stage kind="showcase" title={showcase.title}>
          {showcase.demo}
        </Stage>
      </section>
      <section
        className={layout.capabilities}
        data-page-section="Capability grid"
      >
        <header>
          <h2>{grid.title}</h2>
          <p>{grid.body}</p>
        </header>
        <div className={layout.cards}>
          {grid.cards.map((card) => (
            <article key={card.title}>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
              <Stage kind="capability" title={card.title}>
                {card.demo}
              </Stage>
            </article>
          ))}
        </div>
      </section>
      <section
        className={`${layout.comparison} ${styles.comparison}`}
        data-page-section="Comparison"
      >
        <div>
          <h2>{comparison.title}</h2>
          {comparison.columns.map((column) => (
            <div key={column.title}>
              <h3>{column.title}</h3>
              <ul>
                {column.items.map((item) => (
                  <li key={item}>
                    <Check size={18} color="#7cc0ff" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      {directory ? (
        <section className={styles.section} aria-labelledby="directory">
          <Heading id="directory" parts={directory.heading} />
          <p className={styles.lead}>{directory.body}</p>
          <ul className={styles.directory}>
            {directory.items.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>
                  <Mark name={item.icon} size={24} />
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </Link>
              </li>
            ))}
          </ul>
          <Link className={styles.allProducts} href="/products">
            See all products
          </Link>
        </section>
      ) : null}
      {library ? (
        <section className={styles.section} aria-labelledby="skills-library">
          <Heading id="skills-library" parts={library.heading} />
          <p className={styles.lead}>{library.body}</p>
          {children}
        </section>
      ) : null}
      {options ? (
        <section className={styles.section} aria-labelledby="options">
          <Heading id="options" parts={options.heading} />
          <p className={styles.lead}>{options.body}</p>
          <table className={styles.options}>
            <thead>
              <tr>
                {options.headers.map((header) =>
                  header ? (
                    <th key={header} scope="col">
                      {header}
                    </th>
                  ) : (
                    <td key="corner" />
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {options.rows.map(([label, ...cells]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  {cells.map((cell, index) => (
                    <td key={options.headers[index + 1]}>
                      <span className={styles.optionName}>
                        {options.headers[index + 1]}:{" "}
                      </span>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ) : null}
      <section className={styles.section} aria-labelledby="how-it-works">
        <Heading id="how-it-works" parts={page.steps.heading} />
        <p className={styles.lead}>{page.steps.body}</p>
        <ol className={styles.steps}>
          {page.steps.items.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className={styles.section} aria-labelledby="faq">
        {faqs.heading ? (
          <h2 id="faq">{faqs.heading}</h2>
        ) : (
          <Heading id="faq" parts={["Questions", page.faqTopic]} />
        )}
        <div className={styles.faq}>
          {faqs.items.map((faq, index) => (
            <details key={faq.question} open={index === 0}>
              <summary>
                {faq.question}
                <ChevronDown size={18} color="#6b7077" />
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
        <JsonLd
          value={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.items.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          }}
        />
      </section>
      <section className={layout.close} data-page-section="Closing CTA">
        <h2>{page.closing}</h2>
        <Actions links={[page.primary]} path={`${page.path}_closing`} />
      </section>
    </main>
  );
}
