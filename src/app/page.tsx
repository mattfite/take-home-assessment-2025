import TableClient from "src/components/TableClient";
import { VoterRegistrationResponse } from "src/types/voters";
import { pageLayout, pageTitle } from "../../styled-system/recipes";

const DEFAULT_API_URL = "http://localhost:3000/api/sample_api";

const apiUrl = (() => {
  const envValue = process.env.LOCAL_API?.trim();
  if (!envValue) return DEFAULT_API_URL;
  return envValue.replace(/^['"]|['"]$/g, "");
})();

async function fetchVoterRegistrations(): Promise<VoterRegistrationResponse> {
  const response = await fetch(apiUrl, { cache: "no-store" });

  if (!response.ok) {
    throw new Error("Failed to load voter registration data");
  }

  return (await response.json()) as VoterRegistrationResponse;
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
