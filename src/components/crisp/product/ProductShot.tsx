import { cn } from "@/lib/utils";
import { demoNote, shots, type ShotId } from "@/content/northline";
import styles from "./ProductShot.module.css";

/** One screen from the CRISP application, recorded with demo data. */
export function ProductShot({ id, detail = false, note = true, eager = false, className, beat }: {
  id: ShotId; /** The close-up of one decision. */ detail?: boolean; note?: boolean; eager?: boolean; className?: string; /** How it arrives when the content around it changes. See globals.css. */ beat?: "card";
}) {
  const { alt, capture } = shots[id];
  const main = detail ? capture.detail ?? capture.wide : capture.wide;
  return (
    <figure className={cn(styles.shot, className)} data-shot={id} data-detail={detail || undefined} data-beat={beat}>
      <div className={styles.frame}>
        <picture>
          {!detail && capture.tall && <source media="(max-width: 599px)" srcSet={capture.tall.src} width={capture.tall.width} height={capture.tall.height} />}
          <img src={main.src} width={main.width} height={main.height} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" />
        </picture>
      </div>
      {note && <figcaption>{demoNote}</figcaption>}
    </figure>
  );
}
