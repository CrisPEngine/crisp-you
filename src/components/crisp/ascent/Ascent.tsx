import Link from "next/link";
import { cta } from "@/config/site";
import { journeySteps } from "@/content/northline";
import { ProductShot } from "../product/ProductShot";
import { CrispButton } from "../Button";
import { AscentController } from "./AscentController";
import { ROUTE, WAYPOINTS, staticPath } from "./route";
import styles from "./Ascent.module.css";

const RIDGE = "/brand/imagery/alpine/ridge";

export function Ascent() {
  return (
    <section id="the-ascent" data-crisp-theme="mineral" className={styles.ascent} aria-labelledby="ascent-title">
      <header className={`crisp-container ${styles.intro}`}>
        <h2 id="ascent-title" className="crisp-h2">The Ascent</h2>
        <p>One piece of marketing, from what a business knows to finished work. These are CRISP’s own screens, shown with demo data for a made-up renovation company, Northline Interiors.</p>
        <a href="#layer" className={styles.skip}>Skip the story <span aria-hidden="true">↓</span></a>
      </header>

      <AscentController className={styles.track}>
        <div className={styles.stage} data-ascent="stage">
          <div className={styles.art} aria-hidden="true">
            <div className={styles.range} data-ascent="range" />
            <div className={styles.plane}><div data-ascent="plane" /></div>
            <div className={styles.ridge} data-ascent="ridge" />
            <svg className={styles.route} focusable="false">
              <path data-ascent="guide" className={styles.guide} />
              <path data-ascent="ink" className={styles.casing} />
              <path data-ascent="ink" className={styles.ink} />
            </svg>
            <div className={styles.slate} data-ascent="slate" />
            {journeySteps.map((step, index) => (
              <a key={step.id} href={`#journey-${step.id}`} tabIndex={-1} className={styles.marker} data-ascent="marker">
                <span><small>{index + 1}</small> {step.name}</span>
              </a>
            ))}
          </div>
          <nav className={styles.rail} aria-label="Steps in the Ascent">
            <ol className="crisp-container">
              {journeySteps.map((step) => (
                <li key={step.id}><a href={`#journey-${step.id}`} data-ascent="link" data-step={step.id}>{step.name}</a></li>
              ))}
            </ol>
          </nav>
        </div>

        <figure className={styles.still} aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${RIDGE}-1536.webp`} width="1536" height="1024" alt="" loading="lazy" decoding="async" />
          <svg viewBox="0 0 1536 1024" focusable="false">
            <path d={staticPath(1536, 1024)} className={styles.casing} />
            <path d={staticPath(1536, 1024)} className={styles.ink} />
            {WAYPOINTS.map((index, i) => (
              <g key={index} transform={`translate(${ROUTE[index][0] * 1536} ${ROUTE[index][1] * 1024})`}>
                <circle r="13" />
                <text x="-30" y="-14" textAnchor="end">{journeySteps[i].name}</text>
              </g>
            ))}
          </svg>
        </figure>

        <ol className={styles.steps}>
          {journeySteps.map((step, index) => (
            <li key={step.id} id={`journey-${step.id}`} data-ascent="step" className={styles.step}>
              <div className={styles.pin}>
                <div className={`crisp-container ${styles.frame}`}>
                  <article data-ascent="caption" className={styles.caption} aria-labelledby={`journey-${step.id}-title`}>
                    <p data-beat="mark" className={styles.count}><span aria-hidden="true"><strong>{`0${index + 1}`}</strong> / 05</span><span className="sr-only">Step {index + 1} of 5</span></p>
                    <h3 data-beat="lead" id={`journey-${step.id}-title`}>{step.name}</h3>
                    <p data-beat="support" className={styles.outcome}>{step.outcome}</p>
                    <p data-beat="support" className={styles.payoff}>{step.payoff}</p>
                    <ProductShot id={step.shot} detail note={false} beat="card" className={styles.evidence} />
                    {index === journeySteps.length - 1 ? (
                      <div data-beat="late" className={styles.actions}>
                        <CrispButton href={cta.href} event="hero_cta_click" eventProps={{ location: "journey_summit" }}>{cta.primary}</CrispButton>
                        <CrispButton href="/demo" variant="dark-ghost" event="demo_engagement" eventProps={{ location: "journey_summit" }}>See CRISP in action</CrispButton>
                      </div>
                    ) : (
                      <Link data-beat="late" href={`/demo#${step.id}`} className={styles.more}>See {step.name} in the demo</Link>
                    )}
                  </article>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </AscentController>
    </section>
  );
}
