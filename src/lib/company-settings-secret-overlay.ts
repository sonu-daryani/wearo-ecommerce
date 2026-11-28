import type { CompanySettings } from "@prisma/client";

/**
 * Previously filled payment secret fields via MongoDB `findRaw` when Prisma + MongoDB returned
 * them as null. On Postgres the ORM row is authoritative, so this is a pass-through kept for
 * existing callers.
 */
export async function mergeCompanySettingsSecrets(row: CompanySettings): Promise<CompanySettings> {
  return row;
}
