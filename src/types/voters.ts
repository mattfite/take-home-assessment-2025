// src/types/voters.ts

export interface VoterRegistration {
  State: string;
  DeadlineInPerson: string;
  DeadlineByMail: string;
  DeadlineOnline: string;
  ElectionDayRegistration: string;
  OnlineRegistrationLink: string;
  Description: string;
}

export interface VoterRegistrationResponse {
  success: boolean;
  data: VoterRegistration[];
  error?: string;
}
