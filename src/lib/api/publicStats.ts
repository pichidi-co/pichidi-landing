export type PublicStats = {
  customers: number;
  users: number;
  shifts: number;
  locations: number;
  attendances: number;
};

function count(value: unknown) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? Math.round(value) : null;
}

export async function fetchPublicStats(): Promise<PublicStats | null> {
  const root = (
    process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080/api/v1/customer"
  ).replace(/\/customer\/?$/, "");

  try {
    const res = await fetch(`${root}/public/stats`, { next: { revalidate: 60 } });
    if (!res.ok) return null;
    const json = (await res.json()) as { success?: boolean; data?: Record<string, unknown> };
    if (!json.success || !json.data) return null;

    const customers = count(json.data.customers);
    const users = count(json.data.users);
    const shifts = count(json.data.shifts);
    const locations = count(json.data.locations);
    const attendances = count(json.data.attendances);
    if (
      customers === null ||
      users === null ||
      shifts === null ||
      locations === null ||
      attendances === null
    ) {
      return null;
    }

    return { customers, users, shifts, locations, attendances };
  } catch {
    return null;
  }
}
