import { describe, it, expect, vi, afterEach } from "vitest";
import { fetchVoterRegistrations } from "../page";

describe("fetchVoterRegistrations", () => {
  afterEach(() => {
    delete process.env.LOCAL_API;
    vi.unstubAllGlobals();
  });

  it("uses relative API endpoint by default", async () => {
    process.env.LOCAL_API = "";
    const payload = { success: true, data: [] };
    const jsonMock = vi.fn().mockResolvedValue(payload);
    const fetchMock = vi.fn().mockResolvedValue({
      json: jsonMock,
    });

    vi.stubGlobal("fetch", fetchMock);

    const result = await fetchVoterRegistrations();

    expect(fetchMock).toHaveBeenCalledWith("/api/sample_api", {
      cache: "no-store",
    });
    expect(result).toEqual(payload);
  });
});
