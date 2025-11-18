// src/app/api/sample_api/__tests__/route.test.ts

import { describe, it, expect, vi, beforeEach } from 'vitest';

import { GET } from '../route';
import { getAllData } from '@/lib/fetchData';
import { createMockNextRequest } from '@/lib/testUtils';


const mockData = [{
    State: "Alabama",
    DeadlineInPerson: "2018-10-22",
    DeadlineByMail: "2018-10-22",
    DeadlineOnline: "2018-10-22",
    ElectionDayRegistration: "",
    OnlineRegistrationLink:
        "https://web.archive.org/web/20190209174006/https://www.alabamavotes.gov/olvr/default.aspx",
    Description: "Postmarked or submitted 15 days before the election.",
},
{
    State: "Alaska",
    DeadlineInPerson: "2018-10-07",
    DeadlineByMail: "2018-10-07",
    DeadlineOnline: "2018-10-07",
    ElectionDayRegistration: "",
    OnlineRegistrationLink:
        "https://web.archive.org/web/20190209174006/https://voterregistration.alaska.gov/",
    Description: "Postmarked or submitted 30 days before the election.",
}];

vi.mock('@/lib/fetchData', () => ({
    getAllData: vi.fn().mockResolvedValue([
        {
            State: "Alabama",
            DeadlineInPerson: "2018-10-22",
            DeadlineByMail: "2018-10-22",
            DeadlineOnline: "2018-10-22",
            ElectionDayRegistration: "",
            OnlineRegistrationLink:
                "https://web.archive.org/web/20190209174006/https://www.alabamavotes.gov/olvr/default.aspx",
            Description: "Postmarked or submitted 15 days before the election.",
        },
        {
            State: "Alaska",
            DeadlineInPerson: "2018-10-07",
            DeadlineByMail: "2018-10-07",
            DeadlineOnline: "2018-10-07",
            ElectionDayRegistration: "",
            OnlineRegistrationLink:
                "https://web.archive.org/web/20190209174006/https://voterregistration.alaska.gov/",
            Description: "Postmarked or submitted 30 days before the election.",
        },
    ])
}));


describe('/api/sample_api', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("GET > returns registration data", async () => {
        const req = createMockNextRequest();

        const res = await GET(req);
        const json = await res.json();

        expect(res.status).toBe(200);
        expect(Array.isArray(json.data)).toBe(true);
        expect(json.data.length).toBe(2);

        // Validate first item shape
        expect(json.data[0]).toHaveProperty("State");
        expect(json.data[0]).toHaveProperty("DeadlineInPerson");
        expect(json.data).toEqual([
            {
                State: "Alabama",
                DeadlineInPerson: "2018-10-22",
                DeadlineByMail: "2018-10-22",
                DeadlineOnline: "2018-10-22",
                ElectionDayRegistration: "",
                OnlineRegistrationLink:
                    "https://web.archive.org/web/20190209174006/https://www.alabamavotes.gov/olvr/default.aspx",
                Description: "Postmarked or submitted 15 days before the election.",
            },
            {
                State: "Alaska",
                DeadlineInPerson: "2018-10-07",
                DeadlineByMail: "2018-10-07",
                DeadlineOnline: "2018-10-07",
                ElectionDayRegistration: "",
                OnlineRegistrationLink:
                    "https://web.archive.org/web/20190209174006/https://voterregistration.alaska.gov/",
                Description: "Postmarked or submitted 30 days before the election.",
            },
        ]);
    });

    it("GET returns registration data", async () => {
        (getAllData as any).mockResolvedValue(mockData);

        const res = await GET({} as any);
        expect(res.status).toBe(200);

        const json = await res.json();

        expect(json.success).toBe(true);
        expect(Array.isArray(json.data)).toBe(true);
        expect(json.data.length).toBe(2);
        expect(json.data[0].State).toBe("Alabama");
    });


    it("GET returns 500 when getAllData throws", async () => {
        (getAllData as any).mockRejectedValue(new Error("DB error"));

        const res = await GET({} as any);
        expect(res.status).toBe(500);

        const json = await res.json();

        expect(json.success).toBe(false);
        expect(json.error).toBe("Internal Server Error");
    });

});
