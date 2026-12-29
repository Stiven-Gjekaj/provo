// Make the addresses of the page from the address that is open now.
function cleanAddress(href) {
  const url = new URL(href);
  url.pathname = url.pathname.replace(/index\.html$/, "");
  url.search = "";
  url.hash = "";
  return url;
}

// Make an address with these values only, for example { lang, mode }.
export function pageAddress(href, values) {
  const url = cleanAddress(href);
  for (const [name, value] of Object.entries(values)) if (value) url.searchParams.set(name, value);
  return url.href;
}

export function reportAddress(href, lang, report) {
  return `${pageAddress(href, { lang })}#r=${report}`;
}

// A person types this address, so it has no protocol and no last slash.
export function shortAddress(href) {
  const url = cleanAddress(href);
  return (url.host + url.pathname).replace(/\/$/, "");
}

const MODES = ["buy", "sell"];

// Return null when the address does not select a path.
export function readMode(search) {
  const mode = new URLSearchParams(search).get("mode");
  return MODES.includes(mode) ? mode : null;
}
