import Link from "next/link";
import { core, modules } from "@/content/roadmap";
import { StatusTag } from "./StatusTag";

/** What a customer buys today, and the optional modules that would build on it. */
export function CorePlatform({ detail = true }: { detail?: boolean }) {
  return (
    <div className="crisp-core mt-8">
      <div className="crisp-core-main" data-crisp-theme="mineral">
        <h3>CRISP Core <StatusTag status="Available" surface="dark" /></h3>
        <p>A complete platform for deciding, preparing, approving and tracking marketing.</p>
        <ul>{core.map(({ id, name, outcome }) => <li key={id}><strong>{name}</strong>{detail && <span>{outcome}</span>}</li>)}</ul>
      </div>
      {modules.map(({ id, name, outcome, does, status }) => (
        <div key={id} className="crisp-core-module">
          <h3>{name}</h3>
          <StatusTag status={status} label={`${status} optional module`} />
          <p>{outcome}</p>
          {detail && <ul>{does.map((item) => <li key={item}>{item}</li>)}</ul>}
          <Link href={`/roadmap#${id}`} className="crisp-arrow-link">Where {name} stands</Link>
        </div>
      ))}
      <p className="crisp-core-shared"><strong>One foundation.</strong> <span>Each module will use the same Brand Brain, approvals, connections and usage limits as CRISP Core. You’d add one only if you want it.</span></p>
    </div>
  );
}
