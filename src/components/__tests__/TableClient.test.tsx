import { describe, it, expect, vi, beforeEach, test } from 'vitest';
import { render, screen, fireEvent, within } from "@testing-library/react";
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

    test("renders friendly error when API indicates failure", () => {
        const response: VoterRegistrationResponse = {
            success: false,
            data: [],
            error: "Internal Server Error",
        };

        renderWithProviders(<TableClient data={response} />);

        expect(
            screen.getByText("Internal Server Error")
        ).toBeInTheDocument();
    });

    test("state filter lists every state returned from API data", async () => {
        const states = ["Alabama", "District of Columbia", "Wyoming"];
        const testRows = states.map(buildRecord);
        const response = buildResponse(testRows);

        renderWithProviders(
            <TableClient data={response} initialPageSize={testRows.length} />,
        );

        const trigger = screen.getByRole("combobox", { name: /select states/i });
        fireEvent.click(trigger);

        const listbox = await screen.findByRole("listbox");
        states.forEach((state) => {
            expect(
                within(listbox).getByRole("option", { name: state }),
            ).toBeInTheDocument();
        });
    });
});
