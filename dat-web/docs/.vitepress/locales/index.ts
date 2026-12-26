import { ar } from './ar.ts'
import { bn } from './bn.ts'
import { de } from './de.ts'
import { en } from './en.ts'
import { es } from './es.ts'
import { fr } from './fr.ts'
import { hi } from './hi.ts'
import { id } from './id.ts'
import { ja } from './ja.ts'
import { ko } from './ko.ts'
import { pt } from './pt.ts'
import { ru } from './ru.ts'
import { ur } from './ur.ts'
import { zh } from './zh.ts'
import { fa } from './fa.ts'
import { mr } from './mr.ts'
import { vi } from './vi.ts'
import { te } from './te.ts'
import { ha } from './ha.ts'
import { tr } from './tr.ts'
import { sw } from './sw.ts'
import { ta } from './ta.ts'
import { th } from './th.ts'
import { it } from './it.ts'

export const messages = { en, ko, ja, zh, de, fr, es, ar, id, pt, hi, ru, bn, ur, fa, mr, vi, te, ha, tr, sw, ta, th, it }

export type LocaleCode = keyof typeof messages
export type Messages = typeof en
export type MessageKey = keyof Messages

export const localeCodes = Object.keys(messages) as LocaleCode[]

export const localeNames = Object.fromEntries(
  localeCodes.map((code) => [code, messages[code].label]),
) as Record<LocaleCode, string>

export const DEFAULT_LOCALE: LocaleCode = 'en'

export const RTL_LOCALES: readonly string[] = ['ar', 'ur', 'fa']

export type TextDir = 'ltr' | 'rtl'

export function localeDir(code: string): TextDir {
  return RTL_LOCALES.includes(code) ? 'rtl' : 'ltr'
}

function withDir(code: LocaleCode) {
  return { ...messages[code], dir: localeDir(code) }
}

export const vitepressLocales = {
  root: withDir(DEFAULT_LOCALE),
  ...(Object.fromEntries(localeCodes.map((code) => [code, withDir(code)])) as {
    [K in LocaleCode]: ReturnType<typeof withDir>
  }),
}
