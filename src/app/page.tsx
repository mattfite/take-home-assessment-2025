import TableClient from "src/components/TableClient";
import { VoterRegistrationResponse } from "src/types/voters";
import { pageLayout, pageTitle } from "../../styled-system/recipes";

const DEFAULT_API_URL = "/api/sample_api";

const resolveApiUrl = () => {
  const envValue = process.env.LOCAL_API?.trim();
  if (!envValue) return DEFAULT_API_URL;
  return envValue.replace(/^['"]|['"]$/g, "");
};

export async function fetchVoterRegistrations(): Promise<VoterRegistrationResponse> {
  const apiUrl = resolveApiUrl();
  try {
    const response = await fetch(apiUrl, { cache: "no-store" });
    const payload = (await response
      .json()
      .catch(() => null)) as VoterRegistrationResponse | null;

    if (payload) {
      return payload;
    }

    return {
      success: false,
      data: [],
      error: "Unable to parse server response",
    };
  } catch (error) {
    console.error("Failed to load voter registration data", error);
    throw new Error("Failed to load voter registration data");
  }
}

export default async function Page() {
  const data = await fetchVoterRegistrations();

  return (
    <div className={pageLayout()}>
      <h1 className={pageTitle()}>Voter Registration</h1>
      <TableClient data={data} />
    </div>
  );
}
