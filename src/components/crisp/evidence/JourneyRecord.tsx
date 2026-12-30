import { Fragment } from "react";
import { journeySteps } from "@/content/northline";
import { PhoneFold } from "../PhoneFold";
import { Rail } from "../Rail";
import { ProductShot } from "../product/ProductShot";
import { ShotExplorer } from "../product/ShotExplorer";
import styles from "./JourneyRecord.module.css";

const rail = journeySteps.map(({ id, name }) => ({ id, label: name }));

/** The whole example, one view at a time, with who did what at each stage. */
export function JourneyRecord() {
  return (
    <div className={styles.record}>
      <Rail items={rail} label="Stages in this example" className="crisp-rail-bar" />
      {journeySteps.map((step, index) => (
        <section key={step.id} id={step.id} className={styles.stage} aria-labelledby={`${step.id}-title`}>
          <div className="crisp-container">
            <header className={styles.head}>
              <h2 id={`${step.id}-title`} className={`crisp-h2 ${styles.name}`}><span aria-hidden="true">{index + 1}</span>{step.name}</h2>
              <p className={styles.outcome}>{step.outcome}</p>
            </header>
            {step.moments.map((moment, i) => {
              const view = <div className={styles.moment}>
                <div className={styles.words}>
                  <h3>{moment.title}</h3>
                  <p>{moment.body}</p>
                </div>
                <ShotExplorer id={moment.shot} className={styles.view}><ProductShot id={moment.shot} eager={index === 0 && i === 0} /></ShotExplorer>
              </div>;
              // The longest stage keeps the work and its review open on phones. The rest is one press away.
              const side = step.moments.length > 2 && (i === 0 || i === step.moments.length - 1);
              return side ? <PhoneFold key={moment.title} label={moment.title} className={styles.fold}>{view}</PhoneFold> : <Fragment key={moment.title}>{view}</Fragment>;
            })}
            <dl className={styles.split}>
              <div><dt>CRISP</dt><dd>{step.crisp}</dd></div>
              <div><dt>Northline’s team</dt><dd>{step.person}</dd></div>
            </dl>
          </div>
        </section>
      ))}
    </div>
  );
}
