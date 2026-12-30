import { cn } from "@/lib/utils";
import { illustrationNote, northline, shots, type ShotId } from "@/content/northline";
import { BrandMark } from "../BrandMark";
import styles from "./ProductShot.module.css";

/** Marks an area that ShotExplorer can point at. */
const part = (id: string) => id ? { "data-part": id } : {};

function Rows({ rows }: { rows: readonly (readonly [string, string, string])[] }) {
  return <dl className={styles.rows}>{rows.map(([id, term, value]) => <div key={term} {...part(id)}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>;
}

function Confidence() {
  return <span className={styles.confidence}><i /><i /><i data-off="" /> Medium</span>;
}

function Signals({ detail }: { detail: boolean }) {
  return (
    <ul className={styles.signals}>{northline.signals.map(({ id, idea, because, verdict }) => (
      <li key={id} {...part(id)}>
        <p><strong>{idea}</strong>{!detail && <span>{because}</span>}</p>
        <span className={styles.verdict}>{verdict}</span>
      </li>
    ))}</ul>
  );
}

function Opportunity({ detail, brief }: { detail: boolean; brief: boolean }) {
  const { title, why, evidence, next } = northline.opportunity;
  return (
    <>
      <div className={styles.lead}>
        <p className={styles.flag}>Recommended next</p>
        <p className={styles.title}>{title}</p>
        {!detail && <p className={styles.why} {...part("why")}>{why}</p>}
      </div>
      <dl className={styles.rows}>
        {detail && <div {...part("why")}><dt>Why</dt><dd>{why}</dd></div>}
        {!detail && !brief && <div {...part("evidence")}><dt>Evidence</dt><dd>{evidence}</dd></div>}
        <div {...part("evidence")}><dt>Confidence</dt><dd><Confidence /></dd></div>
        {!detail && <div><dt>Next step</dt><dd>{next}</dd></div>}
        <div {...part("decision")}><dt>Status</dt><dd><strong className={styles.waiting}>Ready for your decision</strong></dd></div>
      </dl>
    </>
  );
}

function Research({ detail }: { detail: boolean }) {
  return (
    <ul className={styles.signals}>{(detail ? northline.research.slice(1) : northline.research).map(([id, question, answer, result]) => (
      <li key={id} {...part(id)}>
        <p><strong>{question}</strong><span>{answer}</span></p>
        <span className={styles.verdict}>{result}</span>
      </li>
    ))}</ul>
  );
}

function Article({ detail }: { detail: boolean }) {
  const { title, opening, outline, search, social } = northline.article;
  return (
    <div className={styles.article}>
      <div className={styles.page} {...part("draft")}>
        <p className={styles.title}>{title}</p>
        <p className={styles.why}>{opening}</p>
        {!detail && <ol className={styles.outline}>{outline.map((item) => <li key={item}>{item}</li>)}</ol>}
      </div>
      <dl className={styles.extras}>
        {!detail && <div {...part("search")}><dt>Search listing</dt><dd><strong>{search[0]}</strong>{search[1]}</dd></div>}
        <div {...part("social")}><dt>Supporting post, draft</dt><dd>{social}</dd></div>
      </dl>
    </div>
  );
}

function Review({ detail }: { detail: boolean }) {
  const checks = detail ? northline.review.checks.slice(1) : northline.review.checks;
  return (
    <>
      <div className={styles.lead} {...part("revision")}>
        <p className={styles.flag}>Revision 2</p>
        {!detail && <p className={styles.title}>{northline.article.title}</p>}
      </div>
      <ul className={styles.checks}>{checks.map(([id, name, result]) => (
        <li key={name} {...part(id)} data-changed={result === "Passed" ? undefined : ""}><span>{name}</span><span>{result}</span></li>
      ))}</ul>
      <p className={styles.decision} {...part("revision")}><strong className={styles.waiting}>Waiting for a person</strong>{!detail && <span>Approval will apply to revision 2 only.</span>}</p>
    </>
  );
}

function Inbox({ detail }: { detail: boolean }) {
  const thread = detail ? northline.inbox.slice(0, 1) : northline.inbox;
  return (
    <dl className={styles.thread}>{thread.map(([id, question, answer]) => <div key={question} {...part(id)}><dt>{question}</dt><dd>{answer}</dd></div>)}</dl>
  );
}

function Delivery() {
  return (
    <>
      <div className={styles.receipt}><p className={styles.flag}>Example record</p><p>Made up to show the layout. Nothing was sent or published.</p></div>
      <Rows rows={northline.delivery} />
    </>
  );
}

/** One product view: a genuine capture when the manifest has one, otherwise a labelled illustration. */
export function ProductShot({ id, detail = false, brief = false, note = true, eager = false, className }: {
  id: ShotId; detail?: boolean; /** Opportunity only: the recommendation without its working. */ brief?: boolean; note?: boolean; eager?: boolean; className?: string;
}) {
  const { title, alt, capture } = shots[id];
  if (capture) {
    const main = detail ? capture.detail ?? capture.wide : capture.wide;
    return (
      <figure className={cn(styles.shot, className)} data-shot={id}>
        <div className={styles.frame}>
          <picture>
            {!detail && capture.tall && <source media="(max-width: 599px)" srcSet={capture.tall.src} width={capture.tall.width} height={capture.tall.height} />}
            <img src={main.src} width={main.width} height={main.height} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" />
          </picture>
        </div>
        {note && <figcaption>CRISP application, release {capture.release}, with sample data for a fictional business.</figcaption>}
      </figure>
    );
  }
  return (
    <figure className={cn(styles.shot, className)} data-shot={id} data-detail={detail || undefined}>
      <div className={styles.sheet}>
        <p className={styles.bar}>
          <BrandMark variant="monogram" tone="alpine" decorative className={styles.mark} />
          <span>{title}</span>
          <span className={styles.label}>Illustrative example</span>
        </p>
        {id === "brand" && <Rows rows={detail ? northline.brand.filter(([, term]) => term !== "Sounds like" && term !== "For") : northline.brand} />}
        {id === "signals" && <Signals detail={detail} />}
        {id === "opportunity" && <Opportunity detail={detail} brief={brief} />}
        {id === "research" && <Research detail={detail} />}
        {id === "article" && <Article detail={detail} />}
        {id === "review" && <Review detail={detail} />}
        {id === "inbox" && <Inbox detail={detail} />}
        {id === "delivery" && <Delivery />}
      </div>
      {note && <figcaption>{illustrationNote}</figcaption>}
    </figure>
  );
}
