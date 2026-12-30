/** Invisible targets that keep section links from the previous website working. */
export function OlderAnchors({ ids }: { ids: readonly string[] }) {
  return <>{ids.map((id) => <span key={id} id={id} className="crisp-anchor" />)}</>;
}
