import {DatManager, DatPayload, Dat} from "./index.js";
import {DatError, DatErrorCodes} from "./error.js";

export type Logger = {
    debug: (...args: unknown[]) => void,
    info: (...args: unknown[]) => void,
    warn: (...args: unknown[]) => void,
    error: (...args: unknown[]) => void,
};

type CmsOptions = {
    uri: string;
    token: string;
    logger: Logger;
    intervalMs: number;
    connectTimeoutMs: number;
    syncTimeoutMs: number;
};

function parseResponse(bytes: Uint8Array): {version: number, certificates: string} {
    if (bytes.some(byte => byte > 0x7f)) {
        throw new DatError(DatErrorCodes.CMS_MALFORMED, "response is not strict ASCII");
    }
    const body = new TextDecoder("ascii", {fatal: true}).decode(bytes);
    if (!body.length) {
        throw new DatError(DatErrorCodes.CMS_MALFORMED, "response is empty");
    }
    const separator = body.indexOf("\n");
    const versionLine = separator < 0 ? body : body.slice(0, separator);
    if (!versionLine.length) {
        throw new DatError(DatErrorCodes.CMS_MALFORMED, "response has no version line");
    }
    if (!/^[0-9]+$/.test(versionLine)) {
        throw new DatError(DatErrorCodes.CMS_MALFORMED, "version line is not a plain decimal integer");
    }
    const version = Number(versionLine);
    if (!Number.isSafeInteger(version)) {
        throw new DatError(DatErrorCodes.CMS_MALFORMED, "version line exceeds the safe integer range");
    }
    return {version, certificates: separator < 0 ? "" : body.slice(separator + 1).trim()};
}

export class DatCmsManager {
    private version = 0;
    private readonly manager = new DatManager();
    private scheduler: ReturnType<typeof setInterval>|null = null;
    private activeController: AbortController|null = null;
    private _lastError: DatError|null = new DatError(DatErrorCodes.CMS_NOT_SYNCED);

    private constructor(private readonly options: CmsOptions) {}

    getManager(): DatManager {
        return this.manager;
    }

    lastError(): DatError|null {
        return this._lastError;
    }

    getVersion(): number {
        return this.version;
    }

    async issue(plain: Uint8Array | string, secure: Uint8Array | string): Promise<string> {
        return this.manager.issue(plain, secure);
    }

    async parse(dat: Dat | string): Promise<DatPayload> {
        return this.manager.parse(dat);
    }

    async sync(): Promise<void> {
        try {
            await this.syncOrThrow();
            this._lastError = null;
        } catch (e) {
            const err = e instanceof DatError
                ? e : new DatError(DatErrorCodes.CMS_UNKNOWN, "unclassified cms failure", e);
            if (err.retry !== "state") {
                this._lastError = err;
                this.options.logger.error(`[CRITICAL] DAT CMS SYNC ${this.options.uri}`, err.code, err);
            }
        }
    }

    async syncOrThrow(): Promise<void> {
        const {uri, logger, syncTimeoutMs} = this.options;
        if (this.activeController) {
            logger.debug(`cms sync skipped, previous sync still running: ${uri}`);
            throw new DatError(DatErrorCodes.CMS_SYNC_IN_PROGRESS);
        }

        const url = `${uri}?version=${this.version}`;
        const controller = new AbortController();
        this.activeController = controller;
        const timer = syncTimeoutMs > 0 ? setTimeout(() => controller.abort(), syncTimeoutMs) : null;
        try {
            const {version, certificates} = parseResponse(await this.fetchCertificates(url, controller));
            if (!certificates) {
                logger.debug(`no new certificate: ${url}`);
                return;
            }
            if (version < this.version) {
                logger.warn(DatErrorCodes.CMS_VERSION_RESET, this.version, version);
            }
            let renew: number;
            try {
                renew = await this.manager.imports(certificates, false);
            } catch (e) {
                throw new DatError(DatErrorCodes.CMS_IMPORT_FAILED, "cannot apply received certificates", e);
            }
            this.version = version;
            logger.debug(`renew ${renew} certificates: ${url}`);
        } finally {
            if (timer !== null) clearTimeout(timer);
            this.activeController = null;
        }
    }

    private async fetchCertificates(url: string, controller: AbortController): Promise<Uint8Array> {
        const {uri, token, connectTimeoutMs} = this.options;
        const timer = connectTimeoutMs > 0 ? setTimeout(() => controller.abort(), connectTimeoutMs) : null;
        let response: Response;
        try {
            response = await fetch(url, {
                headers: {Authorization: token},
                redirect: "manual",
                signal: controller.signal,
            });
        } catch (e) {
            throw new DatError(DatErrorCodes.CMS_UNREACHABLE, `cannot reach ${uri}`, e);
        } finally {
            if (timer !== null) clearTimeout(timer);
        }
        if (!response.ok) {
            throw DatCmsManager.httpStatusError(response.status);
        }
        try {
            return new Uint8Array(await response.arrayBuffer());
        } catch (e) {
            throw new DatError(DatErrorCodes.CMS_UNREACHABLE, `cannot read ${uri}`, e);
        }
    }

    private static httpStatusError(status: number): DatError {
        switch (status) {
            case 401: return new DatError(DatErrorCodes.CMS_UNAUTHORIZED, "http 401");
            case 403: return new DatError(DatErrorCodes.CMS_FORBIDDEN, "http 403");
            case 404: return new DatError(DatErrorCodes.CMS_ENDPOINT_NOT_FOUND, "http 404");
        }
        if (status >= 500 && status <= 599) {
            return new DatError(DatErrorCodes.CMS_SERVER_ERROR, `http ${status}`);
        }
        return new DatError(DatErrorCodes.CMS_HTTP_STATUS, `http ${status}`);
    }

    stop(): void {
        this.activeController?.abort();
        if (this.scheduler !== null) {
            clearInterval(this.scheduler);
            this.scheduler = null;
        }
    }

    static builder(): DatCmsManagerBuilder {
        return new DatCmsManagerBuilder(async options => {
            const cms = new DatCmsManager(options);
            await cms.sync();
            if (options.intervalMs > 0) {
                cms.scheduler = setInterval(() => void cms.sync(), options.intervalMs);
            }
            return cms;
        });
    }
}

class DatCmsManagerBuilder {
    private _uri: URL = new URL("http://localhost:8088");
    private _token: string = "";
    private _verifyOnly: boolean = false;
    private _intervalSeconds: number = 60;
    private _connectTimeoutSeconds: number = 5;
    private _syncTimeoutSeconds: number = 15;
    private _logger: Logger = {
        debug: () => {},
        info: () => {},
        warn: () => {},
        error: () => {}
    };

    constructor(private readonly create: (options: CmsOptions) => Promise<DatCmsManager>) {}

    uri(uri: string): this {
        try {
            this._uri = new URL(uri);
        } catch (e) {
            throw new DatError(DatErrorCodes.CONFIG_URI_INVALID, "cannot be parsed as a uri", e);
        }
        if (this._uri.protocol !== 'http:' && this._uri.protocol !== 'https:') {
            throw new DatError(DatErrorCodes.CONFIG_URI_INVALID, "scheme must be http or https");
        }
        return this;
    }

    token(token: string): this {
        this._token = token;
        return this;
    }

    verifyOnly(verifyOnly: boolean): this {
        this._verifyOnly = verifyOnly;
        return this;
    }

    logger(logger: Logger|any): this {
        this._logger = logger;
        return this;
    }

    intervalSeconds(intervalSeconds: number): this {
        this._intervalSeconds = intervalSeconds;
        return this;
    }

    intervalOff(): this {
        this._intervalSeconds = 0;
        return this;
    }

    connectTimeoutSeconds(seconds: number): this { this._connectTimeoutSeconds = seconds; return this; }
    syncTimeoutSeconds(seconds: number): this { this._syncTimeoutSeconds = seconds; return this; }

    async build(): Promise<DatCmsManager> {
        if (this._uri.pathname.length > 1) {
            throw new DatError(DatErrorCodes.CONFIG_URI_INVALID, `must be path-less: ${this._uri}`);
        }
        if (this._uri.search.length > 0) {
            throw new DatError(DatErrorCodes.CONFIG_URI_INVALID, `must be query-less: ${this._uri}`);
        }

        const path = this._verifyOnly ? "/v1/certs/verify-only" : "/v1/certs";
        const uri = `${this._uri.protocol}//${this._uri.host}${path}`;

        return this.create({
            uri,
            token: this._token,
            logger: this._logger,
            intervalMs: this._intervalSeconds * 1000,
            connectTimeoutMs: this._connectTimeoutSeconds * 1000,
            syncTimeoutMs: this._syncTimeoutSeconds * 1000,
        });
    }
}
