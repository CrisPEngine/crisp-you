import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { getWebsitePayload } from "@/cms/payload";
import { editorUiEnabled } from "@/cms/settings";
import { EditorialContent } from "@/cms/EditorialContent";
import type { EditorialDocument } from "@/cms/public-content";

export const dynamic = "force-dynamic";
export const metadata = { title: "Private editorial preview | CRISP", robots: { index: false, follow: false } };

export default async function EditorialPreview({ params }: { params: Promise<{ collection: string; id: string }> }) {
  const { collection, id } = await params;
  if (!editorUiEnabled() || !(collection === "articles" || collection === "marketing-pages") || !/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(Number(id))) notFound();
  const payload = await getWebsitePayload();
  const { user } = await payload.auth({ headers: await headers() });
  if (user?.collection !== "editors") notFound();
  const document = await payload.findByID({ collection, id: Number(id), draft: true, depth: 0, overrideAccess: false, user, disableErrors: true });
  if (!document) notFound();
  const editorial = document as unknown as EditorialDocument;
  return (
    <article className="crisp-container py-14">
      <p className="mb-4 text-sm font-bold">Private editorial preview</p>
      <h1 className="crisp-h1">{editorial.title}</h1>
      <p className="crisp-body mt-5">{editorial.intro ?? editorial.dek}</p>
      <EditorialContent document={editorial} />
    </article>
  );
}
