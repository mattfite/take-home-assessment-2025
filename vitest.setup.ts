// vitest.setup.ts
import { vi } from "vitest";
import '@testing-library/jest-dom/vitest';


// -------------------------------------------
// 1. Mock Next.js server APIs
// -------------------------------------------

vi.mock("next/headers", () => {
    return {
        headers: () => new Headers(),
        cookies: () => ({
            get: vi.fn(),
            set: vi.fn(),
            delete: vi.fn()
        }),
    };
});

vi.mock("next/navigation", () => ({
    redirect: (url: string) => {
        throw new Error("redirect:" + url); // Useful for testing redirects
    },
}));

// -------------------------------------------
// 2. Mock NextAuth (@/auth)
// -------------------------------------------
// vi.mock("@/auth", async () => {
//     const mod = await import("./__mocks__/@/lib/auth");
//     return mod;
// });


// -------------------------------------------
// 3. Optional React DOM matchers (if needed later)
// -------------------------------------------
// import '@testing-library/jest-dom/vitest';

// -------------------------------------------
// 7. Silence React’s act() warnings
// -------------------------------------------
// globalThis.IS_REACT_ACT_ENVIRONMENT = false;