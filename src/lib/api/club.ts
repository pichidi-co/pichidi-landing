import { publicFetch } from "../client";

export type ClubSignupResult = {
  already: boolean;
  firstName: string;
  demoUrl?: string;
};

type ClubResponse = {
  success: boolean;
  already: boolean;
  data: {
    id: string;
    firstName: string;
    source: string;
    demoUrl?: string;
  };
};

export async function registerClubLead(input: {
  firstName: string;
  lastName: string;
  phone: string;
  source: string;
}): Promise<ClubSignupResult> {
  const json = await publicFetch<ClubResponse>("/club", {
    method: "POST",
    body: JSON.stringify(input),
  });

  return {
    already: Boolean(json.already),
    firstName: json.data?.firstName ?? input.firstName,
    demoUrl: json.data?.demoUrl,
  };
}
