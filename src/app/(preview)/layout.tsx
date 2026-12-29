import "../globals.css";

export default function PreviewLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className="bg-[var(--color-alpine)] text-[var(--color-mineral)]"><main>{children}</main></body></html>;
}
