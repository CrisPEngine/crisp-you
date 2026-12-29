/// <reference types="react/canary" />
import { ViewTransition } from "react";

/**
 * A short settle when moving between pages. React skips it for Back and Forward, so
 * scroll restoration stays immediate, and browsers without support simply swap the page.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return <ViewTransition default="none" update="crisp-page">{children}</ViewTransition>;
}
