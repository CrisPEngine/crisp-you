"use client";

import Link from "next/link";
import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { SectionViewEvent } from "./SectionViewEvent";
import { StatusTag } from "./StatusTag";
import { Tabs } from "./Tabs";
import { stage, statusSentence, type Stage } from "@/content/roadmap";
import styles from "./IntelligenceLayer.module.css";

type Node = readonly [id: string, name: string, detail: string];

const technology: readonly Node[] = [
  ["site", "Your website and CMS", "Stays where it is"],
  ["social", "Your social accounts", "Connected if you choose"],
];
const assistants: readonly Node[] = [
  ["ai", "Claude, ChatGPT and others", "Connected through MCP, an open standard"],
];
const layer: readonly Node[] = [
  ["brain", "Brand Brain", "What’s true about your business"],
  ["opportunity", "Opportunity intelligence", "What’s worth doing next, and why"],
  ["orchestration", "Orchestration", "Who does what, in which order, and who approves"],
];
const outcomes: readonly Node[] = [
  ["content", "Content and campaigns", "Planned around one goal"],
  ["tools", "Action in your marketing tools", "Sent where you’ve authorised"],
  ["results", "A record you can check", "What was approved, sent and confirmed"],
];

/** Three real ways in. Each lights the parts it uses. */
const routes: readonly { id: string; label: string; status: Stage; uses: readonly string[]; text: string }[] = [
  {
    id: "ask", label: "Ask from your AI", status: stage("mcp"), uses: ["ai", "brain", "opportunity", "results"],
    text: "You ask your assistant what to work on next. Through a connection you authorised, it reads Brand Brain and your current opportunities, so the answer is about your business. It sees only what you’ve allowed.",
  },
  {
    id: "plan", label: "Act on an opportunity", status: stage("campaigns"), uses: ["site", "brain", "opportunity", "orchestration", "content"],
    text: "CRISP notices that customers need something your website doesn’t explain. You decide it matters. CRISP plans the work around that goal, gathers research and prepares each piece for approval.",
  },
  {
    id: "publish", label: "Publish and check", status: stage("meta"), uses: ["social", "orchestration", "tools", "results"],
    text: `Someone approves a numbered version. CRISP publishes it to an eligible Facebook Page or Instagram account you’ve connected, then records what happened. ${statusSentence("linkedin", "payload")}`,
  },
];

/** The central idea of the product: what you have, the layer CRISP adds, and what comes out. */
export function IntelligenceLayer({ page = "/" }: { page?: string }) {
  const [route, setRoute] = useState(routes[0]);
  const list = (nodes: readonly Node[]) => (
    <ul>{nodes.map(([id, name, detail]) => <li key={id} data-on={route.uses.includes(id) || undefined}><strong>{name}</strong><span>{detail}</span></li>)}</ul>
  );
  return (
    <section id="layer" className={styles.section} aria-labelledby="layer-title">
      <SectionViewEvent event="handoff_view" page={page} />
      <div className="crisp-container">
        <div className={styles.head}>
          <h2 id="layer-title" className="crisp-h2">Keep your tools. Add the layer that connects them.</h2>
          <p className="crisp-body">Your CMS doesn’t know your goals. Your AI assistant doesn’t know what was approved. CRISP holds that knowledge in one place, works out what should happen next and coordinates it through the tools you already have.</p>
        </div>
        <Tabs id="route" label="Ways to use CRISP" className={styles.routes}
          onSelect={(id) => { setRoute(routes.find((item) => item.id === id) ?? routes[0]); trackEvent("capability_explored", { page, location: `layer_${id}` }); }}
          items={routes.map(({ id, label, status, text }) => ({ id, label, content: <p className={styles.route}><StatusTag status={status} /> <span>{text}</span></p> }))} />
        <div className={styles.diagram}>
          <div className={styles.side}>
            <h3>Your technology</h3>
            {list(technology)}
            <h3>Your AI</h3>
            {list(assistants)}
          </div>
          <div className={styles.core}>
            <h3>CRISP, one intelligence layer</h3>
            {list(layer)}
          </div>
          <div className={styles.side}>
            <h3>What you get</h3>
            {list(outcomes)}
          </div>
          <p className={styles.gate}><strong>People make the decisions.</strong> <span>Your team chooses what to pursue, approves what gets published and authorises every connection.</span></p>
        </div>
        <p className={styles.links}>
          {page !== "/integrations" && <Link href="/integrations" className="crisp-arrow-link">See what connects today</Link>}
          <Link href="/integrations#ai" className="crisp-arrow-link">How your AI fits in</Link>
        </p>
      </div>
    </section>
  );
}
