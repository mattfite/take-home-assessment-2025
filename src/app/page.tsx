import TableClient from "src/components/TableClient";
import { pageLayout, pageTitle } from "../../styled-system/recipes";
import { fetchVoterRegistrations } from "@/lib/fetchData";

export default async function Page() {
  const data = await fetchVoterRegistrations();

  return (
    <div className={pageLayout()}>
      <h1 className={pageTitle()}>Voter Registration</h1>
      <TableClient data={data} />
    </div>
  );
}
