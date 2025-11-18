// src/lib/test-utils/mock-next-request.ts
import { NextRequest } from 'next/server';

export function createMockNextRequest(init: Partial<RequestInit> & { url?: string } = {}): NextRequest {
    const url = init.url || 'http://localhost';
    const baseRequest = new Request(url, init);

    const mockNextRequest = {
        ...baseRequest,
        json: async () => JSON.parse(init.body as string),
        cookies: {
            get: () => undefined,
        },
        nextUrl: new URL(url),
        ua: {},
        page: {},
        [Symbol.for('INTERNALS')]: {},
    };

    return mockNextRequest as unknown as NextRequest;
}