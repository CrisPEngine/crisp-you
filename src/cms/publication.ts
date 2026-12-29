import type { Where } from "payload";

export function publicPublicationWhere(): Where {
  return {
    _status: { equals: "published" },
    noIndex: { equals: false },
    publishedAt: { less_than_equal: new Date().toISOString() },
  };
}

export function isPublicPublication(row: { _status: unknown; noIndex?: unknown; publishedAt?: unknown }): boolean {
  return row._status === "published" && row.noIndex === false
    && typeof row.publishedAt === "string" && Date.parse(row.publishedAt) <= Date.now();
}
