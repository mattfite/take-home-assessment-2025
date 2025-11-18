// src/lib/fetchData.ts
import {
    VoterRegistration,
    VoterRegistrationResponse,
} from "src/types/voters";
import { knexConn } from "./knex.config";

const DEFAULT_ERROR_MESSAGE = "Failed to load voter registration data";
const DEFAULT_API_URL = "/api/sample_api";

const resolveApiUrl = () => {
    const envValue = process.env.LOCAL_API?.trim();
    if (!envValue) {
        return DEFAULT_API_URL;
    }
    return envValue.replace(/^['"]|['"]$/g, "");
};

export async function getAllData(): Promise<VoterRegistration[]> {
    try {
        const data = await knexConn<VoterRegistration>(
            "voter_registration_deadlines",
        ).select("*");
        return data;
    } catch (error) {
        console.error("Error fetching data:", error);
        throw error;
    }
}

type Fetcher = typeof fetch;

export async function fetchVoterRegistrations(
    fetcher: Fetcher = fetch,
): Promise<VoterRegistrationResponse> {
    const apiUrl = resolveApiUrl();

    try {
        const response = await fetcher(apiUrl, { cache: "force-cache" });
        const payload = (await response.json().catch(() => null)) as
            | VoterRegistrationResponse
            | null;

        if (payload) {
            return payload;
        }

        return {
            success: false,
            data: [],
            error: "Unable to parse server response",
        };
    } catch (error) {
        console.error(DEFAULT_ERROR_MESSAGE, error);
        return {
            success: false,
            data: [],
            error: DEFAULT_ERROR_MESSAGE,
        };
    }
}
