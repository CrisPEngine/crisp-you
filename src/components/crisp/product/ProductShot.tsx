import { cn } from "@/lib/utils";
import { illustrationNote, northline, shots, type ShotId } from "@/content/northline";
import { BrandMark } from "../BrandMark";
import styles from "./ProductShot.module.css";

function Rows({ rows }: { rows: readonly (readonly [string, string])[] }) {
  return <dl className={styles.rows}>{rows.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>;
}

function Confidence() {
  return <span className={styles.confidence}><i /><i /><i data-off="" /> Medium</span>;
}

function Opportunity({ detail, brief }: { detail: boolean; brief: boolean }) {
  const { title, why, evidence, next, others } = northline.opportunity;
  return (
    <>
      <div className={styles.lead}>
        <p className={styles.flag}>Recommended next</p>
        <p className={styles.title}>{title}</p>
        {!detail && <p className={styles.why}>{why}</p>}
      </div>
      <dl className={styles.rows}>
        {detail && <div><dt>Why</dt><dd>{why}</dd></div>}
        {!detail && !brief && <div><dt>Evidence</dt><dd>{evidence}</dd></div>}
        <div><dt>Confidence</dt><dd><Confidence /></dd></div>
        {!detail && <div><dt>Next step</dt><dd>{next}</dd></div>}
        <div><dt>Status</dt><dd><strong className={styles.waiting}>Ready for your decision</strong></dd></div>
      </dl>
      {!detail && !brief && <ul className={styles.others}>{others.map(([name, verdict]) => <li key={name}><span>{name}</span><span>{verdict}</span></li>)}</ul>}
    </>
  );
}

function Article({ detail }: { detail: boolean }) {
  const { title, opening, outline, search, social } = northline.article;
  return (
    <div className={styles.article}>
      <div className={styles.page}>
        <p className={styles.title}>{title}</p>
        <p className={styles.why}>{opening}</p>
        {!detail && <ol className={styles.outline}>{outline.map((item) => <li key={item}>{item}</li>)}</ol>}
      </div>
      <dl className={styles.extras}>
        {!detail && <div><dt>Search listing</dt><dd><strong>{search[0]}</strong>{search[1]}</dd></div>}
        <div><dt>Supporting post, draft</dt><dd>{social}</dd></div>
      </dl>
    </div>
  );
}

function Review({ detail }: { detail: boolean }) {
  const checks = detail ? northline.review.checks.slice(1) : northline.review.checks;
  return (
    <>
      <div className={styles.lead}>
        <p className={styles.flag}>Revision 2</p>
        {!detail && <p className={styles.title}>{northline.article.title}</p>}
      </div>
      <ul className={styles.checks}>{checks.map(([name, result]) => (
        <li key={name} data-changed={result === "Passed" ? undefined : ""}><span>{name}</span><span>{result}</span></li>
      ))}</ul>
      <p className={styles.decision}><strong className={styles.waiting}>Waiting for a person</strong>{!detail && <span>Approval will apply to revision 2 only.</span>}</p>
    </>
  );
}

function Inbox({ detail }: { detail: boolean }) {
  const thread = detail ? northline.inbox.slice(0, 1) : northline.inbox;
  return (
    <dl className={styles.thread}>{thread.map(([question, answer]) => <div key={question}><dt>{question}</dt><dd>{answer}</dd></div>)}</dl>
  );
}

/** One product view: a genuine capture when the manifest has one, otherwise a labelled illustration. */
export function ProductShot({ id, detail = false, brief = false, note = true, eager = false, className }: {
  id: ShotId; detail?: boolean; /** Opportunity only: the recommendation without its working. */ brief?: boolean; note?: boolean; eager?: boolean; className?: string;
}) {
  const { title, alt, capture } = shots[id];
  if (capture) {
    const main = detail ? capture.detail : capture.wide;
    return (
      <figure className={cn(styles.shot, className)}>
        <picture>
          {!detail && <source media="(max-width: 599px)" srcSet={capture.tall.src} width={capture.tall.width} height={capture.tall.height} />}
          <img src={main.src} width={main.width} height={main.height} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" />
        </picture>
        {note && <figcaption>CRISP application, release {capture.release}, with sample data for a fictional business.</figcaption>}
      </figure>
    );
  }
  return (
    <figure className={cn(styles.shot, className)} data-detail={detail || undefined}>
      <div className={styles.sheet}>
        <p className={styles.bar}>
          <BrandMark variant="monogram" tone="alpine" decorative className={styles.mark} />
          <span>{title}</span>
          <span className={styles.label}>Illustrative</span>
        </p>
        {id === "brand" && <Rows rows={detail ? northline.brand.slice(0, 4) : northline.brand} />}
        {id === "opportunity" && <Opportunity detail={detail} brief={brief} />}
        {id === "article" && <Article detail={detail} />}
        {id === "review" && <Review detail={detail} />}
        {id === "inbox" && <Inbox detail={detail} />}
      </div>
      {note && <figcaption>{illustrationNote}</figcaption>}
    </figure>
  );
}
