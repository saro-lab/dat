import {readFile} from "node:fs/promises";
import {afterEach, describe, expect, it, vi} from "vitest";
import {DatCmsManager} from "./index.js";

const {certificates, hard_vectors} = JSON.parse(await readFile(
    new URL("../test/fixtures/cms_v1_state_transitions.json", import.meta.url), "utf8",
));
const first = `41\n${certificates.hmac0.wire_ascii}`;
const next = `42\n${certificates.hmacA.wire_ascii}`;

afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
});

function mockCms(response: string = first) {
    const fetch = vi.fn<typeof globalThis.fetch>().mockResolvedValueOnce(new Response(response));
    vi.stubGlobal("fetch", fetch);
    return fetch;
}

describe("CMS manager lifecycle", () => {
    it("sends the token without following redirects and rotates issuers only after a valid update", async () => {
        const fetch = mockCms()
            .mockResolvedValueOnce(new Response(next + "\nnot-a-certificate"))
            .mockResolvedValueOnce(new Response(next));
        const cms = await DatCmsManager.builder().uri("https://cms.example:8088/")
            .token("fixture").intervalOff().build();
        expect(fetch).toHaveBeenCalledWith("https://cms.example:8088/v1/certs?version=0", {
            headers: {Authorization: "fixture"}, redirect: "manual", signal: expect.any(AbortSignal),
        });
        const {plain, secure} = hard_vectors.payload;
        const original = await cms.issue(plain, secure);
        expect(original.split(".")[1]).toBe("0");
        await cms.sync();
        expect(cms.lastError()).toMatchObject({code: "DAT_CMS_IMPORT_FAILED", retry: "permanent"});
        expect(cms.getVersion()).toBe(41);
        expect(cms.getManager().find(10n)).toBeNull();
        expect((await cms.issue(plain, secure)).split(".")[1]).toBe("0");
        await cms.sync();
        expect(fetch.mock.calls.slice(1).map(([url]) => url)).toEqual(Array(2).fill("https://cms.example:8088/v1/certs?version=41"));
        expect(cms.lastError()).toBeNull();
        expect(cms.getVersion()).toBe(42);
        const current = await cms.issue(plain, secure);
        expect(current.split(".")[1]).toBe("a");
        for (const token of [original, current]) {
            expect(await cms.parse(token)).toMatchObject({plain, secure});
        }
    });

    it("receives verify-only keys on the dedicated endpoint and decrypts existing tokens", async () => {
        const pair = hard_vectors.representative_pairs.find((p: {kind: string}) => p.kind === "ecdsa_verify_only");
        const fetch = mockCms(`44\n${pair.certificate_ascii}`);
        const cms = await DatCmsManager.builder().verifyOnly(true).intervalOff().build();
        expect(fetch.mock.calls[0][0]).toBe("http://localhost:8088/v1/certs/verify-only?version=0");
        expect(await cms.parse(pair.dat_ascii)).toMatchObject(hard_vectors.payload);
        await expect(cms.issue("plain", "secure")).rejects.toMatchObject({
            code: "DAT_MANAGER_NO_ISSUABLE_CERTIFICATE", cause: {code: "DAT_CERT_VERIFY_ONLY"},
        });
    });

    it("cancels a periodic sync in flight and prevents overlapping requests", async () => {
        vi.useFakeTimers();
        const fetch = mockCms().mockImplementationOnce((_, init) => new Promise((_, reject) => {
            init!.signal!.addEventListener("abort", () => reject(init!.signal!.reason));
        }));
        const cms = await DatCmsManager.builder().intervalSeconds(1).build();
        await vi.advanceTimersByTimeAsync(2000);
        await expect(cms.syncOrThrow()).rejects.toMatchObject({code: "DAT_CMS_SYNC_IN_PROGRESS", retry: "state"});
        expect(cms.lastError()).toBeNull();
        cms.stop();
        cms.stop();
        await vi.advanceTimersByTimeAsync(3000);
        expect(fetch).toHaveBeenCalledTimes(2);
        expect(fetch.mock.calls[1][1]?.signal?.aborted).toBe(true);
        expect(cms.lastError()).toMatchObject({code: "DAT_CMS_UNREACHABLE"});
        expect(cms.getVersion()).toBe(41);
        expect(vi.getTimerCount()).toBe(0);
    });

    it.each(["connect", "body"])("enforces the %s deadline and permits a retry", async phase => {
        vi.useFakeTimers();
        const fetch = mockCms().mockImplementationOnce((_, init) => {
            const aborted = new Promise<never>((_, reject) => {
                init!.signal!.addEventListener("abort", () => reject(init!.signal!.reason));
            });
            if (phase === "connect") return aborted;
            return Promise.resolve(Object.assign(new Response(), {arrayBuffer: () => aborted}));
        }).mockResolvedValueOnce(new Response(next));
        const cms = await DatCmsManager.builder().intervalOff().connectTimeoutSeconds(1).syncTimeoutSeconds(3).build();
        const sync = cms.sync();
        const signal = fetch.mock.calls[1][1]?.signal;
        await vi.advanceTimersByTimeAsync(phase === "connect" ? 999 : 2999);
        expect(signal?.aborted).toBe(false);
        await vi.advanceTimersByTimeAsync(1);
        await sync;
        expect(signal?.aborted).toBe(true);
        expect(cms.lastError()).toMatchObject({code: "DAT_CMS_UNREACHABLE", retry: "transient"});
        expect(cms.getVersion()).toBe(41);
        expect(vi.getTimerCount()).toBe(0);
        await cms.sync();
        expect(cms.lastError()).toBeNull();
        expect(cms.getVersion()).toBe(42);
    });
});
