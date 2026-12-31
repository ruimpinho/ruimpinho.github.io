// Calling codes by ISO country. When several share a code, the first one here is the one picked from the code alone.
// Left out: China, North Korea, Russia and Iran, where WhatsApp is blocked (checked in December 2026), and a military territory.
const CODES = `US1 CA1 AG1 AI1 AS1 BB1 BM1 BS1 DM1 DO1 GD1 GU1 JM1 KN1 KY1 LC1 MP1 MS1 PR1 SX1 TC1 TT1 VC1 VG1 VI1
KZ7 EG20 ZA27 GR30 NL31 BE32 FR33 ES34 HU36 IT39 VA39 RO40 CH41 AT43 GB44 GG44 IM44 JE44 DK45 SE46 NO47 SJ47 PL48 DE49
PE51 MX52 CU53 AR54 BR55 CL56 CO57 VE58 MY60 AU61 CC61 CX61 ID62 PH63 NZ64 SG65 TH66 JP81 KR82 VN84 TR90 IN91 PK92 AF93 LK94 MM95
SS211 MA212 EH212 DZ213 TN216 LY218 GM220 SN221 MR222 ML223 GN224 CI225 BF226 NE227 TG228 BJ229 MU230 LR231 SL232 GH233 NG234 TD235 CF236 CM237 CV238 ST239
GQ240 GA241 CG242 CD243 AO244 GW245 SC248 SD249 RW250 ET251 SO252 DJ253 KE254 TZ255 UG256 BI257 MZ258 ZM260 MG261 RE262 YT262 ZW263 NA264 MW265 LS266 BW267 SZ268 KM269
SH290 ER291 AW297 FO298 GL299 GI350 PT351 LU352 IE353 IS354 AL355 MT356 CY357 FI358 AX358 BG359 LT370 LV371 EE372 MD373 AM374 BY375 AD376 MC377 SM378 UA380 RS381 ME382 XK383 HR385 SI386 BA387 MK389
CZ420 SK421 LI423 FK500 BZ501 GT502 SV503 HN504 NI505 CR506 PA507 PM508 HT509 GP590 BL590 MF590 BO591 GY592 EC593 GF594 PY595 MQ596 SR597 UY598 CW599 BQ599
TL670 NF672 BN673 NR674 PG675 TO676 SB677 VU678 FJ679 PW680 WF681 CK682 NU683 WS685 KI686 NC687 TV688 PF689 TK690 FM691 MH692 HK852 MO853 KH855 LA856
BD880 TW886 MV960 LB961 JO962 SY963 IQ964 KW965 SA966 YE967 OM968 PS970 AE971 IL972 BH973 QA974 BT975 MN976 NP977 TJ992 TM993 AZ994 GE995 KG996 UZ998`;
const codes = new Map(CODES.split(/\s+/).map((entry) => [entry.slice(0, 2), entry.slice(2)] as const));

export const callingCode = (country: string) => codes.get(country) || '';

// The flag as an emoji. Windows has no flags and shows the two letters of the country instead.
export const flag = (country: string) => country.replace(/./g, (letter) => String.fromCodePoint(127397 + letter.charCodeAt(0)));

export const countries = () => {
  const names = new Intl.DisplayNames('en', { type: 'region' });
  return [...codes].map(([id, code]) => ({ id, code, name: names.of(id) || id })).sort((a, b) => a.name.localeCompare(b.name, 'en'));
};

// The visitor's country, guessed from the time zone of the device. Nothing is sent anywhere, unlike a lookup by IP address.
export const visitorCountry = () => {
  try {
    type WithZones = Intl.Locale & { getTimeZones?: () => string[]; timeZones?: string[] };
    const zones = (country: string) => {
      const locale = new Intl.Locale(`und-${country}`) as WithZones;
      return locale.getTimeZones?.() || locale.timeZones || [];
    };
    const zoneName = (timeZone?: string) => new Intl.DateTimeFormat('en', { timeZone }).resolvedOptions().timeZone;
    const here = zoneName();
    const ids = [...codes.keys()];
    const found = ids.find((id) => zones(id).includes(here))
      // Some zones have an old and a new name, such as Asia/Calcutta and Asia/Kolkata.
      || ids.find((id) => zones(id).some((zone) => zone.split('/')[0] === here.split('/')[0] && zoneName(zone) === here));
    const region = found || new Intl.Locale(navigator.language).region || '';
    return codes.has(region) ? region : '';
  } catch {
    return '';
  }
};

// In these countries the first zero is part of the number.
const KEEP_ZERO = ['IT', 'VA', 'SM', 'CI', 'CG', 'GA'];
const withoutTrunk = (digits: string, country: string) => {
  if (country === 'HU') return digits.replace(/^06/, '');
  if (country === 'BY') return digits.replace(/^80(?=\d{9}$)/, '');
  if (country === 'KZ') return digits.replace(/^8(?=\d{10}$)/, '');
  if (country === 'LT') return digits.replace(/^[08](?=\d{8}$)/, '');
  return KEEP_ZERO.includes(country) ? digits : digits.replace(/^0+/, '');
};

// Reads a number in any usual format: 918..., +351 918..., 00351918... or 351918...
// A country code written in the number wins over the chosen country.
export const readPhone = (value: string, country: string): { country: string; national: string } | null => {
  const text = value.replace(/\(0\)/g, '').trim();
  const digits = text.replace(/\D/g, '');
  const code = callingCode(country);

  if (/^\(?(\+|00)/.test(text)) {
    const full = digits.replace(/^00/, '');
    const owner = code && full.startsWith(code) ? country : [...codes].find(([, other]) => full.startsWith(other))?.[0];
    return owner ? { country: owner, national: withoutTrunk(full.slice(callingCode(owner).length), owner) } : null;
  }
  // The code without its + sign. The length tells it from a number that only starts with the same digits.
  if (code && digits.startsWith(code) && digits.length >= (country === 'BR' ? 12 : 11) && digits.length - code.length >= 7) {
    return { country, national: withoutTrunk(digits.slice(code.length), country) };
  }
  return { country, national: withoutTrunk(digits, country) };
};

export const phoneError = (value: string, country: string) => {
  if (!value.trim()) return '';
  if (!/^[+\d\s().\-/]+$/.test(value)) return 'Please use only digits in the number.';
  const phone = readPhone(value, country);
  if (!phone) return 'Please check the country code of the number.';
  if (!phone.country) return 'Please choose your country first.';
  const code = callingCode(phone.country);
  const { length } = phone.national;
  if (code === '1' ? length !== 10 : length < 6 || length + code.length > 15) return 'Please check the number: it looks incomplete or too long.';
  return '';
};
