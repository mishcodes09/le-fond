export const CURRENCY_COOKIE = "lf_currency";
export const CURRENCY_MAX_AGE = 30 * 24 * 60 * 60;
const supported = ["ZAR", "USD", "GBP", "EUR"];
const randCountries = ["ZA", "NA", "BW", "LS", "SZ"];
const euroCountries = ["AT", "BE", "CY", "DE", "EE", "ES", "FI", "FR", "GR", "HR", "IE", "IT", "LT", "LU", "LV", "MT", "NL", "PT", "SI", "SK"];

export function currencyForCountry(country) {
  if (!country?.trim()) return "ZAR";
  const code = country.trim().toUpperCase();
  if (randCountries.includes(code)) return "ZAR";
  if (code === "GB") return "GBP";
  if (euroCountries.includes(code)) return "EUR";
  return "USD";
}

export function readCurrencyCookie(cookies) {
  const value = cookies.split(";").map(item => item.trim()).find(item => item.startsWith(`${CURRENCY_COOKIE}=`))?.slice(CURRENCY_COOKIE.length + 1);
  return supported.includes(value) ? value : "ZAR";
}

export function currencyCookie(value, secure = false) {
  if (!supported.includes(value)) throw new Error("Please choose a supported currency.");
  return `${CURRENCY_COOKIE}=${value}; Path=/; Max-Age=${CURRENCY_MAX_AGE}; SameSite=Lax${secure ? "; Secure" : ""}`;
}
