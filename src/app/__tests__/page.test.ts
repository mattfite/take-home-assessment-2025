import { describe, it, expect, vi, afterEach } from "vitest";
import { fetchVoterRegistrations } from "@/lib/fetchData";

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
    }) as unknown as typeof fetch;

    vi.stubGlobal("fetch", fetchMock);

    const result = await fetchVoterRegistrations();

    expect(fetchMock).toHaveBeenCalledWith("/api/sample_api", {
      cache: "force-cache",
    });
    expect(result).toEqual(payload);
  });

  it("returns a failure payload when the fetch fails", async () => {
    const fetchMock = vi
      .fn()
      .mockRejectedValue(new Error("network error")) as unknown as typeof fetch;

    vi.stubGlobal("fetch", fetchMock);

    const result = await fetchVoterRegistrations();

    expect(result).toEqual({
      success: false,
      data: [],
      error: "Failed to load voter registration data",
    });
  });
});
