import {createHighlighter, createJavaScriptRegexEngine, type Highlighter} from "shiki";

const UTF8_DECODER = new TextDecoder('utf-8');
const UTF8_DECODER_FATAL = new TextDecoder('utf-8', {fatal: true});
let highlighterPromise: Promise<Highlighter|null>|undefined;

export function getHighlighter(): Promise<Highlighter|null> {
    return highlighterPromise ??= createHighlighter({
        langs: [
            'yaml', 'bash', 'powershell', 'bat', 'txt', 'toml', 'xml', 'kts',
            'rust', 'java', 'typescript', 'python', 'csharp', 'go', 'ruby', 'c'
        ],
        themes: ['github-light', 'github-dark'],
        engine: createJavaScriptRegexEngine()
    }).catch(() => {
        highlighterPromise = undefined;
        return null;
    });
}

export async function doCopyToClipboard(element: EventTarget | null, text: string): Promise<boolean> {
    try {
        await navigator.clipboard.writeText(text);
        if (element && element instanceof HTMLElement) {
            element.classList.add('copied');
            setTimeout(() => element.classList.remove('copied'), 1000);
        }
        return true;
    } catch {
        return false;
    }
}

type Result<T> = {pass: boolean, data: T};
export type ResultBytes = Result<Uint8Array> & {odd: boolean};
export type ResultString = Result<string>;

function decodeWithPreview<T>(decode: (strict: boolean) => T, empty: T): Result<T> {
    try {
        return {pass: true, data: decode(true)};
    } catch {
        try {
            return {pass: false, data: decode(false)};
        } catch {
            return {pass: false, data: empty};
        }
    }
}

export function fromBase64(b64: string): ResultBytes {
    const url = b64.replace(/\+/g, '-').replace(/\//g, '_');
    const padded = url.includes('=') ? url : url.padEnd(Math.ceil(url.length / 4) * 4, '=');
    const preview = decodeWithPreview(strict => Uint8Array.fromBase64(padded, {
        alphabet: 'base64url', lastChunkHandling: strict ? 'strict' : 'loose',
    }), new Uint8Array());
    return {...preview, odd: false};
}

export function toUtf8(bytes: Uint8Array): ResultString {
    return decodeWithPreview(strict => (strict ? UTF8_DECODER_FATAL : UTF8_DECODER).decode(bytes), '');
}

export function fromHex(hex: string): ResultBytes {
    const digits = hex.toUpperCase().replace(/[^0-9A-F]+/g, '');
    const odd = digits.length % 2 !== 0;
    if (!digits) return {pass: true, data: new Uint8Array(), odd};
    try {
        return {pass: true, data: Uint8Array.fromHex(odd ? digits + '0' : digits), odd};
    } catch {
        return {pass: false, data: new Uint8Array(), odd};
    }
}
