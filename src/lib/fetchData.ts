// src/lib/fetchData.ts
import { VoterRegistration } from "src/types/voters";
import { knexConn } from "./knex.config";

export async function getAllData(): Promise<VoterRegistration[]> {
    try {
        const data = await knexConn<VoterRegistration>('voter_registration_deadlines').select('*');
        return data;
    } catch (error) {
        console.error('Error fetching data:', error);
        throw error;
    }
}
