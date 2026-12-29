import { Section } from "./Section";

type MediaSlot = "intro" | "brand-brain" | "research" | "draft" | "review" | "handoff" | "walkthrough";
type ApprovedProductMedia = {
  src: string;
  poster: string;
  captions: string;
  release: string;
  title: string;
  transcript: string;
};

// Populate only after approval of a release-tagged capture, its captions and its public copy.
const approvedRecordings: Partial<Record<MediaSlot, ApprovedProductMedia>> = {};

export function ProductMedia({ slot }: { slot: MediaSlot }) {
  const recording = approvedRecordings[slot];
  if (!recording) return null;
  return (
    <Section tone="alpine" borderTop>
      <figure className="max-w-4xl">
        <figcaption className="mb-4">
          <h2 className="crisp-h2">{recording.title}</h2>
          <p className="mt-2 text-sm">Recorded in the CRISP pilot · Release {recording.release}</p>
        </figcaption>
        <video controls playsInline preload="none" poster={recording.poster} className="aspect-video w-full bg-[var(--color-obsidian)]" aria-label={recording.title}>
          <source src={recording.src} type="video/mp4" />
          <track src={recording.captions} kind="captions" srcLang="en" label="English" default />
        </video>
        <details className="mt-4 border-y border-[var(--color-line)] py-3">
          <summary className="cursor-pointer font-bold">Read the transcript</summary>
          <p className="mt-3 whitespace-pre-line">{recording.transcript}</p>
        </details>
      </figure>
    </Section>
  );
}
