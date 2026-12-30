import styles from "./ImmersiveAscent.module.css";

const pathWide = "M440 898 L508 859 L560 845 L543 814 L622 777 L598 750 L685 708 L667 681 L749 638 L739 604 L817 562 L808 535 L881 518 L923 493 L941 440 L983 410 L1005 367 L1044 344 L1060 303 L1095 258 L1123 208";
const pathPortrait = "M213 1295 L276 1226 L252 1185 L350 1123 L325 1075 L407 1023 L387 978 L472 922 L448 858 L533 812 L511 761 L587 713 L574 669 L621 592 L653 512";

function Route({ portrait = false }: { portrait?: boolean }) {
  const path = portrait ? pathPortrait : pathWide;
  return (
    <svg
      className={portrait ? styles.routePortrait : styles.routeWide}
      viewBox={portrait ? "0 0 1024 1536" : "0 0 1536 1024"}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d={path} className={styles.routeGhost} />
      <path d={path} pathLength="1" className={styles.routeShadow} />
      <path d={path} pathLength="1" className={styles.routeInk} />
      <circle cx={portrait ? 653 : 1123} cy={portrait ? 512 : 208} r={portrait ? 13 : 9} className={styles.routeEnd} />
    </svg>
  );
}

export function Landscape() {
  return (
    <>
      <link rel="preload" as="image" href="/brand/imagery/ascent/panorama.webp" media="(width > 820px)" fetchPriority="high" />
      <link rel="preload" as="image" href="/brand/imagery/ascent/portrait.webp" media="(width <= 820px)" fetchPriority="high" />
      <div className={styles.landscape} data-ascent-landscape aria-hidden="true">
        <div className={styles.atmosphere}>
          <div className={styles.openingPlate} />
          <div className={styles.distance} />
          <div className={styles.camera}>
            <div className={styles.massif} />
            <Route />
            <Route portrait />
          </div>
          <div className={styles.near} />
        </div>
        <div className={styles.leftLight} />
        <div className={styles.rightLight} />
      </div>
    </>
  );
}
