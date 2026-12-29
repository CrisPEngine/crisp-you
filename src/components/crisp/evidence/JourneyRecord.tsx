import { journeySteps } from "@/content/northline";
import { CrispButton } from "../Button";
import { ProductShot } from "../product/ProductShot";
import styles from "./JourneyRecord.module.css";

export function JourneyRecord() {
  return (
    <section className={styles.section} aria-labelledby="record-title">
      <div className={`crisp-container ${styles.layout}`}>
        <div className={styles.aside}>
          <h2 id="record-title">One opportunity, start to finish</h2>
          <nav aria-label="Steps in this example">
            <ol>{journeySteps.map((step) => (
              <li key={step.id}><CrispButton href={`#${step.id}`} variant="ghost" className={styles.jump} event="demo_engagement" eventProps={{ page: "/demo", location: step.id }}>{step.name}</CrispButton></li>
            ))}</ol>
          </nav>
          <p>Northline Interiors is a fictional renovation business. We drew these views to explain the workflow. <a href="#first-party">See what we’ve recorded in our own workspace</a>.</p>
        </div>
        <ol className={styles.steps}>
          {journeySteps.map((step) => (
            <li key={step.id} id={step.id} className={styles.step}>
              <h3>{step.name}</h3>
              <p className={styles.payoff}>{step.payoff}</p>
              <ProductShot id={step.shot} className={styles.shot} />
              <div className={styles.reading}>
                <p>{step.detail}</p>
                <p className={styles.note}><strong>Your part.</strong> {step.person}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
