import { describe, it, expect, vi, beforeEach, test } from 'vitest';
import { render, screen } from "@testing-library/react";
import TableClient from "../TableClient";
import { VoterRegistrationResponse } from "@/types/voters";
import { Provider } from "@/components/ui/provider"


function renderWithProviders(ui: React.ReactNode) {
  return render(<Provider>{ui}</Provider>);
}

function buildRecord(state: string): any {
    return {
        State: state,
        DeadlineInPerson: "2024-10-01",
        DeadlineByMail: "2024-10-02",
        DeadlineOnline: "2024-10-03",
        ElectionDayRegistration: "",
        OnlineRegistrationLink: "",
        Description: "Test record",
    };
}

// Helper to build a fake response shape
function buildResponse(data: any[]): VoterRegistrationResponse {
    return {
        success: true,
        data,
    };
}

describe("TableClient", () => {
    test("renders no data message when empty", () => {
        const response = { success: true, data: [] };

        renderWithProviders(<TableClient data={response} />);

        expect(
            screen.getByText("No voter registration data available.")
        ).toBeInTheDocument();
    });

    test("renders 10 rows by default on desktop", () => {
        const testRows = Array.from({ length: 51 }).map((_, i) =>
            buildRecord(`State${i}`)
        );

        const response = buildResponse(testRows);

        renderWithProviders(<TableClient data={response} />);


        // Only table rows in desktop view
        // includes <thead>
        const rows = screen.getAllByRole("row");

        // First row is header, so data rows = rows.length - 1
        const dataRows = rows.length - 1;

        expect(dataRows).toBe(10);
    });
});