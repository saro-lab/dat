<template>
  <div class="certificate-demo md" :aria-busy="busy">
    <section id="panel-generate" aria-labelledby="demo-generate" class="demo-panel">
      <h3 id="demo-generate">{{ t('gen_certs') }}</h3>
      <fieldset class="option-field" :disabled="busy">
        <legend>{{ t('sig_alg') }}</legend>
        <SignatureAlgorithmPicker name="gen-sa" v-model="genCertSignAlg" />
      </fieldset>
      <fieldset class="option-field" :disabled="busy">
        <legend>{{ t('cert_type') }}</legend>
        <div class="g-radio-group certificate-role">
          <div><input type="radio" id="gen-sa-vo-0" name="gen-sa-vo" :value="false" v-model="genCertExportVerifyOnly">
            <label for="gen-sa-vo-0">{{ t('issue_and_verify') }}</label></div>
          <div><input type="radio" id="gen-sa-vo-1" name="gen-sa-vo" :value="true" :disabled="!canExportVerifyOnly" v-model="genCertExportVerifyOnly">
            <label for="gen-sa-vo-1">{{ t('verify_only') }}</label></div>
        </div>
      </fieldset>
      <fieldset class="option-field" :disabled="busy">
        <legend>{{ t('crypto_alg') }}</legend>
        <div class="g-radio-group">
          <div v-for="algorithm in cryptoAlgList" :key="algorithm">
            <input type="radio" :id="`gen-ca-${algorithm}`" name="gen-ca" :value="algorithm" v-model="genCertCryptoAlg">
            <label :for="`gen-ca-${algorithm}`">{{ algorithm }}</label>
          </div>
        </div>
      </fieldset>
      <div class="field-grid generation-fields">
        <label><span class="g-label">{{ t('dat_issue_start') }} · Unix time</span>
          <input class="w-full" type="text" inputmode="numeric" v-model="genCertIssueBegin" :readonly="busy"></label>
        <label><span class="g-label">{{ t('dat_issue_dur') }} · {{ t('seconds') }}</span>
          <input class="w-full" type="text" inputmode="numeric" v-model="genCertIssueDuration" :readonly="busy"></label>
        <label><span class="g-label">{{ t('dat_ttl') }} · {{ t('seconds') }}</span>
          <input class="w-full" type="text" inputmode="numeric" v-model="genCertDatTtl" :readonly="busy"></label>
        <label><span class="g-label">{{ t('gen_count') }}</span>
          <input class="w-full" type="text" inputmode="numeric" v-model="genCertCount" :readonly="busy"></label>
      </div>
      <div class="readout g-ltr" data-allow-mismatch="text" :class="{ bad: !genCertTimeValid }">{{ genCertTimeDisplay }}</div>
      <div class="action-row"><button type="button" class="btn primary" :aria-disabled="busy" @click="perform(doGenerate)">{{ t('gen') }}</button></div>
      <div aria-live="polite"><LogBox v-model="genCertLogList" /></div>
    </section>

    <section id="panel-import" aria-labelledby="demo-import" class="demo-panel">
      <h3 id="demo-import">{{ t('import_certs') }}</h3>
      <label class="input-heading" for="import-cert-list">{{ t('paste_cert') }} <span v-if="importCertCount">({{ importCertCount }})</span></label>
      <div class="language-text">
        <button type="button" :title="t('copy_code')" class="copy" @click="doCopyToClipboard($event.currentTarget, importCertList)"></button>
        <textarea id="import-cert-list" class="w-full h-32" spellcheck="false" :placeholder="t('paste_cert')" v-model="importCertList" :readonly="busy"></textarea>
      </div>
      <div class="action-row"><button type="button" class="btn primary" :aria-disabled="busy" @click="perform(doImportCertificate)">{{ t('import_certs') }}</button></div>
      <div aria-live="polite"><LogBox v-model="importCertLogList" /></div>
    </section>

    <section id="panel-issue" aria-labelledby="demo-issue" class="demo-panel">
      <h3 id="demo-issue">{{ t('issue_dat') }}</h3>
      <fieldset class="certificate-list" :disabled="busy">
        <legend class="input-heading">{{ t('mgr_certs') }} <span>({{ mgrCertList.length }})</span></legend>
        <div v-if="mgrCertCards.length" class="cert-grid">
          <label v-for="card in mgrCertCards" :key="card.cid" class="cert-card" :class="{ selected: card.cid === mgrCertSelectCid }">
            <span class="cert-title">
              <input type="radio" name="issue-cert" :value="card.cid" v-model="mgrCertSelectCid">
              <bdi>CID {{ card.cid }}</bdi><span class="ttl">TTL {{ card.ttl }}</span>
            </span>
            <bdi class="cert-algorithms">{{ card.sig }} · {{ card.crypto }}</bdi>
            <span class="cert-detail"><span>{{ t('dat_issue_dur') }}</span><bdi>{{ card.from }} – {{ card.to }}</bdi></span>
            <span class="cert-detail"><span>{{ t('cert_exp') }}</span><bdi>{{ card.expire }}</bdi></span>
            <span v-if="card.flags.length" class="cert-flags">{{ card.flags.join(' · ') }}</span>
          </label>
        </div>
        <p v-else class="empty-list">{{ t('err_select_cert') }}</p>
      </fieldset>
      <div class="field-grid">
        <label><span class="g-label">{{ t('dat_plain') }}</span>
          <input type="text" class="w-full" spellcheck="false" :readonly="busy" v-model="mgrCertDatPlainText" @input="clearParseDat(true)"></label>
        <label><span class="g-label">{{ t('dat_secure') }}</span>
          <input type="text" class="w-full" spellcheck="false" :readonly="busy" v-model="mgrCertDatSecureText" @input="clearParseDat(true)"></label>
      </div>
      <div class="action-row"><button type="button" class="btn primary" :disabled="!mgrCertList.length" :aria-disabled="busy || !mgrCertList.length" @click="perform(doIssueDat)">{{ t('issue_dat') }}</button></div>
      <div aria-live="polite"><LogBox v-model="mgrCertLogList" /></div>
    </section>

    <section id="panel-verify" aria-labelledby="demo-verify" class="demo-panel">
      <h3 id="demo-verify">{{ t('demo_verify') }}</h3>
      <label class="input-heading" for="verify-token">{{ t('paste_dat') }}</label>
      <div class="language-text">
        <button type="button" :title="t('copy_code')" class="copy" @click="doCopyToClipboard($event.currentTarget, parseDat)"></button>
        <input id="verify-token" type="text" class="w-full" spellcheck="false" :placeholder="t('paste_dat')"
               v-model="parseDat" :readonly="busy" @input="clearParseDat()">
      </div>
      <div class="action-row">
        <button type="button" class="btn primary" :disabled="!canVerify" :aria-disabled="busy || !canVerify" @click="perform(doParseDat)">{{ t('demo_verify') }}</button>
        <button type="button" class="btn" :disabled="busy" @click="clearParseDat(true)">{{ t('clear') }}</button>
      </div>
      <p v-if="!mgrCertList.length" class="empty-list">{{ t('err_cert_empty') }}</p>
      <div aria-live="polite"><LogBox v-model="parseDatLogList" /></div>
      <div v-if="parseDatInfo" class="mt-4 language-text">
        <button type="button" :title="t('copy_code')" class="copy" @click="doCopyToClipboard($event.currentTarget, parseDatInfo)"></button>
        <pre>{{ parseDatInfo }}</pre>
      </div>
      <div class="field-grid">
        <div v-for="field in parsedFields" :key="field.key">
          <label :for="`verified-${field.key}`" class="g-label">{{ t(field.key) }}</label>
          <div class="language-text">
            <button type="button" :title="t('copy_code')" class="copy" @click="doCopyToClipboard($event.currentTarget, field.copy)"></button>
            <input :id="`verified-${field.key}`" type="text" readonly class="w-full" spellcheck="false" :value="field.value">
          </div>
        </div>
      </div>
    </section>

    <section id="panel-bytes" aria-labelledby="demo-bytes" class="demo-panel">
      <h3 id="demo-bytes">{{ t('tool_bytes_title') }}</h3>
      <ToolBytes class="simple" />
    </section>
  </div>
</template>

<script setup lang="ts">
import {computed, ref, shallowRef, watch} from "vue";
import {
  DatCertificate, DatInteger,
  DatCryptoAlgorithm, DatCryptoAlgorithms, DatSignatureAlgorithm, DatSignature, DatCrypto,
  DatManager, Dat, DatArrayBuffer, DatBytes,
} from "saro-dat";
import {Unixtime} from "infinite-unixtime";
import {doCopyToClipboard} from "../src/comm";
import LogBox, {LogItem} from "./LogBox.vue";
import ToolBytes from "./ToolBytes.vue";
import SignatureAlgorithmPicker from "./SignatureAlgorithmPicker.vue";
import {useTranslate} from "../src/langs";

const {t} = useTranslate();
const busy = ref(false);

async function perform(action: () => Promise<void>) {
  if (busy.value) return;
  busy.value = true;
  try {
    await action();
  } finally {
    busy.value = false;
  }
}

const cryptoAlgList = DatCryptoAlgorithms;

const genCertSignAlg = ref<DatSignatureAlgorithm>('HMAC-SHA512-MFS');
const genCertCryptoAlg = ref<DatCryptoAlgorithm>('IV-AES256-GCM');
const genCertExportVerifyOnly = ref(false);
const canExportVerifyOnly = computed(() => DatSignature.supportsVerifyOnly(genCertSignAlg.value));
watch(canExportVerifyOnly, supported => {
  if (!supported) genCertExportVerifyOnly.value = false;
});
const genCertIssueBegin = ref((Unixtime.now().time - 10n).toString());
const genCertIssueDuration = ref('3600');
const genCertDatTtl = ref('1800');
const genCertCount = ref('12');
const genCertLogList = ref<LogItem[]>([]);


const genCertTimeValid = computed(() => checkNumberInput(false, false));

const genCertTimeDisplay = computed(() => {
  if (!genCertTimeValid.value) {
    return t('err_invalid_issue_times');
  }
  let begin = BigInt(genCertIssueBegin.value);
  let duration = BigInt(genCertIssueDuration.value);
  let bt = Unixtime.fromSeconds(begin).format(`yyyy-MM-dd HH:mm:ss`);
  let et = Unixtime.fromSeconds(begin + duration).format(`yyyy-MM-dd HH:mm:ss XXX`).replace(bt.substring(0, 11), '');
  return `${bt} ~ ${et}`;
});

const DATE_FMT = `yyyy-MM-dd HH:mm:ss`;

function certFlags(cert: DatCertificate): string[] {
  const flags: string[] = [];
  if (cert.expired()) {
    flags.push(t('expired'));
  }
  if (!cert.signable()) {
    flags.push(t('verify_only'));
  } else if (!cert.expired() && !cert.issuable()) {
    flags.push(t(cert.datIssuanceEndSeconds < Unixtime.now().time ? `issue_over` : `not_issue_yet`));
  }
  return flags;
}

function checkNumberInput(reset: boolean, withCount: boolean): boolean {
  try {
    DatInteger.toBigInt(genCertIssueBegin.value, t('err_issue_begin_range'), 0n, 253405000799999n);
  } catch (e) {
    if (reset) {
      genCertIssueBegin.value = Unixtime.now().time.toString();
      genCertLogList.value.push(LogItem.warn(`${e} -> Reset`));
    }
    return false;
  }
  try {
    DatInteger.toBigInt(genCertIssueDuration.value, t('err_issue_dur_range'), 1n);
  } catch (e) {
    if (reset) {
      genCertIssueDuration.value = '3600';
      genCertLogList.value.push(LogItem.warn(`${e} -> Reset`));
    }
    return false;
  }
  try {
    DatInteger.toBigInt(genCertDatTtl.value, t('err_dat_ttl_range'), 1n);
  } catch (e) {
    if (reset) {
      genCertDatTtl.value = '1800';
      genCertLogList.value.push(LogItem.warn(`${e} -> Reset`));
    }
    return false;
  }
  if (withCount) {
    try {
      DatInteger.toBigInt(genCertCount.value, t('err_gen_count_range'), 1n, 100n);
    } catch (e) {
      if (reset) {
        genCertCount.value = '12';
        genCertLogList.value.push(LogItem.warn(`${e} -> Reset`));
      }
      return false;
    }
  }
  return true;
}

async function doGenerate() {
  let certs = [];
  genCertLogList.value = [];
  try {
    if (!checkNumberInput(true, true)) return;
    let begin = BigInt(genCertIssueBegin.value);
    let ttl = BigInt(genCertDatTtl.value);
    let duration = BigInt(genCertIssueDuration.value);
    let count = BigInt(genCertCount.value);

    let cidList = makeRandomCid(Number(count));
    const sigAlg = genCertSignAlg.value;
    const cryptoAlg = genCertCryptoAlg.value;
    const verifyOnly = genCertExportVerifyOnly.value && DatSignature.supportsVerifyOnly(sigAlg);

    for (let i = 0; i < count; i++) {

      let signature = await DatSignature.generate(sigAlg);
      let crypto = await DatCrypto.generate(cryptoAlg);
      let cert = new DatCertificate(cidList[i], begin, duration, ttl, signature, crypto);

      certs.push(await cert.exports(verifyOnly));
    }

    importCertList.value = certs.join('\n');
    await doImportCertificate();
    genCertLogList.value.push(LogItem.ok(`${t('cert')} × ${certs.length}`));
  } catch (e: any) {
    genCertLogList.value.push(LogItem.error(e.message || t('err_unknown')));
  }
}

function makeRandomCid(count: number) {
  let list = new Array(count);
  for (let i = 0; i < count; i++) {
    let cid = Math.floor(0xffffff * Math.random());
    if (list.includes(cid)) {
      i--;
      continue;
    }
    list[i] = cid;
  }
  return list;
}

const importCertList = ref('');
const importCertLogList = ref<LogItem[]>([]);
const importCertCount = computed(() => importCertList.value.trim().split(/[\r\n]+/).filter(e => e).length);
async function doImportCertificate() {
  let certs = importCertList.value.trim();
  importCertLogList.value = [];
  if (!certs) {
    importCertLogList.value.push(LogItem.error(t('err_cert_empty')));
    return;
  }
  const imported: DatCertificate[] = [];
  for (const format of certs.split(/[\r\n]+/)) {
    try {
      let cert = await DatCertificate.imports(format);
      if (imported.find(e => e.cid === cert.cid)) {
        throw new Error(`${t('ignored')}: ${t('err_cert_exists')} [cid:${cert.cid.toString(16)}]`);
      }
      imported.push(cert);
    } catch (e: any) {
      importCertLogList.value.push(LogItem.error(e.message || t('err_unknown')));
    }
  }
  const issuer = imported.findLast(cert => cert.issuable());
  const selected = issuer ?? imported.at(-1);
  mgrCertList.value = imported;
  if (imported.length) importCertLogList.value.push(LogItem.ok(`${t('cert')} × ${imported.length}`));
  mgrCertSelectCid.value = selected?.cid.toString(16) ?? '-1';
  mgrCertLogList.value = [];
  clearParseDat();
}

const mgrCertLogList = ref<LogItem[]>([]);
const mgrCertList = shallowRef<DatCertificate[]>([]);
const mgrCertSelectCid = ref('-1');

const mgrCertCards = computed(() => mgrCertList.value.map(cert => {
  const from = Unixtime.fromSeconds(cert.datIssuanceStartSeconds).format(DATE_FMT);
  const to = Unixtime.fromSeconds(cert.datIssuanceEndSeconds).format(DATE_FMT);
  return {
    cid: cert.cid.toString(16),
    ttl: `${cert.datTtlSeconds}${t('seconds')}`,
    sig: cert.signature.algorithm,
    crypto: cert.crypto.algorithm,
    from,
    to: to.startsWith(from.substring(0, 11)) ? to.substring(11) : to,
    expire: Unixtime.fromSeconds(cert.datIssuanceEndSeconds + cert.datTtlSeconds).format(`${DATE_FMT} XXX`),
    flags: certFlags(cert as DatCertificate),
  };
}));
const mgrCertDatPlainText = ref('');
const mgrCertDatSecureText = ref('');
async function doIssueDat() {
  mgrCertLogList.value = [];
  if (mgrCertList.value.length == 0 || mgrCertSelectCid.value === '-1') {
    mgrCertLogList.value.push(LogItem.error(t('err_select_cert')));
    return;
  }
  const cert = mgrCertList.value.find(e => e.cid.toString(16) === mgrCertSelectCid.value);
  if (!cert) {
    mgrCertLogList.value.push(LogItem.error(t('err_select_cert')));
    return;
  }
  if (!cert.issuable()) {
    mgrCertLogList.value.push(LogItem.error(`${t('err_cert_not_issuable')} [cid:${cert.cid.toString(16)}]`));
    return;
  }
  if (cert.expired()) {
    mgrCertLogList.value.push(LogItem.warn(`${t('err_cert_expired')} [cid:${cert.cid.toString(16)}]`));
  }
  const plainText = mgrCertDatPlainText.value;
  const secureText = mgrCertDatSecureText.value;
  if (!plainText) {
    mgrCertLogList.value.push(LogItem.info(t('msg_plain_empty')));
  }
  if (!secureText) {
    mgrCertLogList.value.push(LogItem.info(t('msg_secure_empty')));
  }
  try {
    parseDat.value = await DatManager.issue(cert, plainText, secureText);
    mgrCertLogList.value.push(LogItem.ok(`DAT · ${parseDat.value.length} B · CID ${cert.cid.toString(16)}`));
    await doParseDat();
  } catch (e: any) {
    mgrCertLogList.value.push(LogItem.error(e.message || t('err_unknown')));
  }
}

const parseDat = ref('');
const canVerify = computed(() => mgrCertList.value.length > 0 && parseDat.value.trim().length > 0);
const parseDatLogList = ref<LogItem[]>([]);
const parseDatInfo = ref('');
const parseDatPlainText = ref('');
const parseDatPlainHex = ref('');
const parseDatSecureText = ref('');
const parseDatSecureHex = ref('');
const parsedFields = computed(() => [
  {key: 'plain_text', value: parseDatPlainText.value, copy: parseDatPlainText.value},
  {key: 'secure_text', value: parseDatSecureText.value, copy: parseDatSecureText.value},
  {key: 'plain_hex', value: parseDatPlainHex.value, copy: parseDatPlainHex.value.replace(/\s+/g, '')},
  {key: 'secure_hex', value: parseDatSecureHex.value, copy: parseDatSecureHex.value.replace(/\s+/g, '')},
]);

function clearParseDat(withDat = false) {
  if (withDat) {
    parseDat.value = '';
  }
  parseDatInfo.value = '';
  parseDatLogList.value = [];
  parseDatPlainText.value = '';
  parseDatPlainHex.value = '';
  parseDatSecureText.value = '';
  parseDatSecureHex.value = '';
}

async function doParseDat() {
  clearParseDat();
  const dat = Dat.from(parseDat.value);
  try {
    dat.throwIfInvalid();
    if (dat.format) {
      parseDatInfo.value = `CID: ${dat.cid.toString(16)}\nEXP:\n  ${dat.expire}\n  ${Unixtime.fromSeconds(dat.expire).format(`yyyy-MM-dd (E)\n  a hh:mm:ss XXX`)}`;
    }
    const cert = mgrCertList.value.find(e => e.cid === dat.cid);
    if (!cert) {
      parseDatLogList.value.push(LogItem.error(`${t('err_cert_not_exist')} [cid:${dat.cid}]`));
      return;
    }
    const payload = await DatManager.parse(cert as DatCertificate, dat);
    parseDatPlainHex.value = DatArrayBuffer.toHex(payload.plainBytes, true).toUpperCase();
    parseDatSecureHex.value = DatArrayBuffer.toHex(payload.secureBytes, true).toUpperCase();
    parseDatPlainText.value = payload.plain;
    parseDatSecureText.value = payload.secure;
    parseDatLogList.value.push(LogItem.ok(t('msg_parse_ok')));
    if (!payload.plain) {
      parseDatLogList.value.push(LogItem.info(t('msg_plain_empty')));
    }
    if (!payload.secure) {
      parseDatLogList.value.push(LogItem.info(t('msg_secure_empty')));
    }
    parseDatInfo.value += `\nSA: ${cert.signature.algorithm}\nCA: ${cert.crypto.algorithm}\nDAT: ${parseDat.value.length} B\nsignature: ${dat.signature.byteLength} B`;
  } catch (e: any) {
    parseDatLogList.value.push(LogItem.error(e.message || t('err_unknown')));
    try {
      if (dat.plainBytes.byteLength > 0) {
        parseDatPlainHex.value = DatArrayBuffer.toHex(dat.plainBytes);
        parseDatPlainText.value = DatBytes.toUtf8(dat.plainBytes);
      }
    } catch (e2: any) {}
  }
}
</script>

<style scoped>
.certificate-demo {
  display: grid;
  min-width: 0;
  gap: 1rem;
  margin-block-start: .75rem;
}
.demo-panel {
  min-width: 0;
  padding: clamp(1rem, 2vw, 1.25rem);
  border-radius: .5rem;
  background: var(--plate);
  scroll-margin-block-start: 1rem;
}
.demo-panel > h3 {
  margin: 0 0 1rem;
  padding: 0;
  color: var(--ink);
  font: 600 .9375rem/1.45 var(--sans);
  letter-spacing: -.01em;
}
.option-field, .certificate-list { min-width: 0; margin: 0 0 .7rem; padding: 0; border: 0; }
.option-field legend, .input-heading, .field-grid .g-label, #panel-bytes :deep(h5) {
  display: block;
  padding: 0;
  color: var(--body);
  font: 550 var(--type-meta)/1.5 var(--sans);
  letter-spacing: normal;
  text-transform: none;
}
.option-field legend, .input-heading { margin-block-end: .25rem; }
.input-heading span { color: var(--sub); font: var(--type-meta)/1.5 var(--mono); }
.certificate-role label { font-family: var(--sans); }
.action-row { display: flex; align-items: center; flex-wrap: wrap; gap: .45rem; margin-block-start: .75rem; }
.demo-panel button[aria-disabled="true"] { opacity: .68; }
.demo-panel .btn:disabled {
  color: var(--sub);
  background: transparent;
  border-color: var(--rule);
  cursor: default;
}
.certificate-demo[aria-busy="true"] .btn.primary { cursor: progress; }
.field-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .25rem .75rem; }
.field-grid > label, .field-grid > div { display: flex; flex-direction: column; min-width: 0; }
.field-grid > label input, .field-grid > div .language-text { margin: auto 0 0; }
.field-grid .g-label { margin: .35rem 0 .25rem; }
.generation-fields { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.generation-fields input { direction: ltr; }
.demo-panel :is(input[type="text"], textarea), #panel-bytes :deep(textarea) {
  min-block-size: var(--control-height);
  padding: .3rem .55rem;
  font: 400 var(--type-label)/1.5 var(--mono);
}
.demo-panel .language-text :is(input, textarea), #panel-bytes :deep(textarea) { padding-inline-end: 2.2rem; }
.demo-panel pre {
  color: var(--body);
  font: 400 var(--type-code)/1.65 var(--mono);
}
.readout {
  margin-block-start: .45rem;
  color: var(--sub);
  font: var(--type-meta)/1.55 var(--mono);
  overflow-wrap: anywhere;
}
.readout.bad, .cert-flags { color: var(--error); }
.cert-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr)); gap: .5rem; }
.cert-card {
  display: grid;
  min-width: 0;
  gap: .25rem;
  padding: .55rem .7rem;
  border: 1px solid var(--faint);
  border-inline-start: 3px solid transparent;
  border-radius: .25rem;
  background: var(--ivory);
  cursor: pointer;
}
.cert-card.selected { border-inline-start-color: var(--accent); background: var(--wash); }
.cert-card:focus-within { outline: 2px solid var(--ctrl-ring); outline-offset: 2px; }
.cert-title { display: flex; flex-wrap: wrap; align-items: baseline; gap: .2rem .45rem; font: 650 var(--type-label)/1.45 var(--mono); }
.cert-title input { accent-color: var(--accent); }
.cert-title .ttl { margin-inline-start: auto; color: var(--sub); font-size: var(--type-meta); font-weight: 400; }
.cert-algorithms, .cert-detail bdi { overflow-wrap: anywhere; font: var(--type-meta)/1.55 var(--mono); }
.cert-detail { display: flex; flex-wrap: wrap; align-items: baseline; gap: .1rem .5rem; color: var(--sub); font-size: var(--type-meta); }
.cert-flags, .demo-panel .empty-list { margin: .35rem 0; font-size: var(--type-label); line-height: 1.55; }
.demo-panel > .language-text { margin-block: .25rem; }
.demo-panel :deep(.node) { overflow-wrap: anywhere; word-break: normal; font-size: var(--type-label); line-height: 1.55; }
.demo-panel :deep(.tag) { font: 650 var(--type-meta)/1.5 var(--mono); }
#panel-bytes :deep(textarea) { --text-xs: var(--type-label); --text-xs--line-height: 1.5; }
#panel-bytes :deep(.g-check-group) { flex-wrap: wrap; }
@media (min-width: 700px) {
  .option-field {
    display: flow-root;
    margin: 0;
    padding-block: .35rem .45rem;
  }
  .option-field legend {
    float: inline-start;
    inline-size: 8.25rem;
    padding-block-start: .3rem;
    padding-inline-end: .75rem;
    margin: 0;
  }
  .option-field :deep(.g-radio-group) { margin-inline-start: 8.25rem; }
  .generation-fields { margin-block-start: .5rem; }
}
@media (max-width: 699px) {
  .certificate-demo { gap: .875rem; }
  .demo-panel { padding: .75rem; }
  .demo-panel > h3 { margin-block-end: .8rem; }
  .generation-fields { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .demo-panel :is(input[type="text"], textarea), #panel-bytes :deep(textarea) { font-size: 1rem; }
  #panel-bytes :deep(textarea) { --text-xs: 1rem; }
}
@media (max-width: 36rem) {
  .field-grid:not(.generation-fields) { grid-template-columns: minmax(0, 1fr); }
}
</style>
