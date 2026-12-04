import {DatArrayBufferLike, DatBytes} from "../index.js";

const UTF8_ENCODER = new TextEncoder();
const BASE64URL_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';

function removeSpace(data: string): string {
    return data.replace(/\s+/g, '');
}

export function concat(arr1: ArrayBufferLike|Uint8Array, arr2: ArrayBufferLike|Uint8Array): Uint8Array<ArrayBuffer> {
    const a1 = from(arr1);
    const a2 = from(arr2);
    const result = new Uint8Array(a1.length + a2.length);
    result.set(a1, 0);
    result.set(a2, a1.length);
    return result;
}

export function from(data: ArrayBufferLike|Uint8Array|string|null|undefined): Uint8Array<ArrayBuffer> {
    if (data instanceof Uint8Array) {
        if (data.buffer instanceof ArrayBuffer) {
            return data as Uint8Array<ArrayBuffer>;
        } else if (data.buffer instanceof SharedArrayBuffer) {
            return from(DatArrayBufferLike.toArrayBuffer(data.buffer));
        }
    } else if (DatBytes.isEmpty(data)) {
        return new Uint8Array(0);
    } else if (typeof data === 'string') {
        return UTF8_ENCODER.encode(data);
    } else if (data instanceof ArrayBuffer) {
        return new Uint8Array(data, 0, data.byteLength);
    } else if (data instanceof SharedArrayBuffer) {
        return from(DatArrayBufferLike.toArrayBuffer(data));
    }
    throw new Error('Unsupported Type');
}

export function fromHex(data: ArrayBufferLike|Uint8Array|string|null|undefined, ignoreSpace: boolean = false): Uint8Array<ArrayBuffer> {
    if (typeof data !== 'string') return from(data);
    const hex = ignoreSpace ? removeSpace(data) : data;
    if (Uint8Array.fromHex) return Uint8Array.fromHex(hex);
    if (hex.length % 2 !== 0 || /[^a-fA-F0-9]/.test(hex)) throw new SyntaxError('Invalid hexadecimal input');
    const result = new Uint8Array(hex.length / 2);
    for (let i = 0; i < result.length; i++) {
        result[i] = Number.parseInt(hex.slice(i * 2, i * 2 + 2), 16);
    }
    return result;
}

function decodeBase64(data: string, alphabet: 'base64' | 'base64url'): Uint8Array<ArrayBuffer> {
    if (Uint8Array.fromBase64) {
        return Uint8Array.fromBase64(data, {
            alphabet, lastChunkHandling: 'loose',
        });
    }
    const standard = alphabet === 'base64url' ? data.replace(/-/g, '+').replace(/_/g, '/') : data;
    try {
        return Uint8Array.from(atob(standard), char => char.charCodeAt(0));
    } catch (cause) {
        throw new SyntaxError('Invalid Base64 input', {cause});
    }
}

export function fromBase64(data: ArrayBufferLike|Uint8Array|string|null|undefined): Uint8Array<ArrayBuffer> {
    return typeof data === 'string' ? decodeBase64(data, 'base64') : from(data);
}

export function fromBase64Url(data: ArrayBufferLike|Uint8Array|string|null|undefined): Uint8Array<ArrayBuffer> {
    if (typeof data !== 'string') return from(data);
    const unusedBits = (data.length * 6) % 8;
    const lastSextet = BASE64URL_ALPHABET.indexOf(data.charAt(data.length - 1));
    if (data.length % 4 === 1 || /[^A-Za-z0-9_-]/.test(data) || (lastSextet & ((1 << unusedBits) - 1)) !== 0) {
        throw new SyntaxError('Invalid unpadded Base64Url input');
    }
    return decodeBase64(data, 'base64url');
}

export function toBase64Url(data: Uint8Array): string {
    if (data.toBase64) return data.toBase64({alphabet: 'base64url', omitPadding: true});
    let binary = '';
    for (let offset = 0; offset < data.length; offset += 8192) {
        binary += String.fromCharCode(...data.subarray(offset, offset + 8192));
    }
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function toHex(data: Uint8Array, space: boolean = false): string {
    const hex = data.toHex ? data.toHex() : Array.from(data, byte => byte.toString(16).padStart(2, '0')).join('');
    if (space) {
        return (hex.match(/.{2}/g) || []).join(' ');
    } else {
        return hex;
    }
}
