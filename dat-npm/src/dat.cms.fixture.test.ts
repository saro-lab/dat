import {afterEach, describe, expect, it, vi} from "vitest";
import {readFile} from "node:fs/promises";
import {DatCmsManager} from "./index.js";

type Expectation = {state: string, error: string|null, retry: string, observation: string|null};
type Segment = ["ascii"|"hex"|"certificate", string];
type FixtureCase = {
    id: string;
    initial: string;
    input: {kind: "http", status: number, body: Segment[]} | {kind: "transport", phase: "connect"|"body_receive"};
    expect?: Expectation;
    expect_by_profile?: {safe_integer: Expectation};
};

const fixture = JSON.parse(await readFile(new URL("../test/fixtures/cms_v1_state_transitions.json", import.meta.url), "utf8"));
const wire = (key: string): string => fixture.certificates[key].wire_ascii;

function body(segments: Segment[]) {
    return Buffer.concat(segments.map(([kind, value]) => kind === "certificate"
        ? Buffer.from(wire(value), "ascii")
        : Buffer.from(value, kind)));
}

async function manager(stateName: string) {
    const state = fixture.states[stateName];
    const seed = [state.version, ...state.certificates.map(wire)].join("\n");
    const fetch = vi.fn<typeof globalThis.fetch>().mockResolvedValueOnce(new Response(seed));
    vi.stubGlobal("fetch", fetch);
    const warn = vi.fn();
    const cms = await DatCmsManager.builder().uri("http://fixture.invalid").intervalOff()
        .logger({debug: vi.fn(), info: vi.fn(), error: vi.fn(), warn}).build();
    expect(cms.lastError()).toBeNull();
    expect(cms.getVersion()).toBe(Number(state.version));
    return {cms, fetch, warn};
}

afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
});

describe("G0 CMS fixture", () => {
    it.each(fixture.cases as FixtureCase[])("$id", async ({initial, input, expect: expected, expect_by_profile}) => {
        const {cms, fetch, warn} = await manager(initial);
        const want = expected ?? expect_by_profile!.safe_integer;
        if (input.kind === "http") {
            const bytes = body(input.body);
            fetch.mockResolvedValueOnce(new Response(bytes.length ? bytes : null, {status: input.status}));
        } else if (input.phase === "connect") {
            fetch.mockRejectedValueOnce(new Error("transport"));
        } else {
            const response = new Response();
            vi.spyOn(response, "arrayBuffer").mockRejectedValueOnce(new Error("body_receive"));
            fetch.mockResolvedValueOnce(response);
        }
        if (want.error) {
            await expect(cms.syncOrThrow()).rejects.toMatchObject({code: want.error.split("(")[0], retry: want.retry});
        } else {
            await cms.syncOrThrow();
        }
        const state = fixture.states[want.state];
        if (want.observation) {
            expect(warn).toHaveBeenCalledWith(want.observation, Number(fixture.states[initial].version), Number(state.version));
        } else {
            expect(warn).not.toHaveBeenCalled();
        }
        expect(cms.getVersion()).toBe(Number(state.version));
        expect(await cms.getManager().exports()).toBe(state.certificates.map(wire).join("\n"));
        if (state.issuer) {
            const token = await cms.issue("plain", "");
            expect(token.split(".")[1]).toBe(fixture.certificates[state.issuer].cid);
        } else {
            await expect(cms.issue("plain", "")).rejects.toMatchObject({
                code: state.certificates.length ? "DAT_MANAGER_NO_ISSUABLE_CERTIFICATE" : "DAT_MANAGER_NO_CERTIFICATE",
            });
        }
    });
});

it("cleans timeout state when a non-2xx response returns before its body", async () => {
    vi.useFakeTimers();
    const {cms, fetch} = await manager("seeded");
    fetch.mockResolvedValueOnce(new Response(null, {status: 500}));
    await expect(cms.syncOrThrow()).rejects.toMatchObject({code: "DAT_CMS_SERVER_ERROR"});
    expect(vi.getTimerCount()).toBe(0);
    fetch.mockResolvedValueOnce(new Response("42"));
    await expect(cms.syncOrThrow()).resolves.toBeUndefined();
});
