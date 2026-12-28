// Make the addresses of the page from the address that is open now.
function pageAddress(href) {
  const url = new URL(href);
  url.pathname = url.pathname.replace(/index\.html$/, "");
  url.search = "";
  url.hash = "";
  return url;
}

export function languageAddress(href, lang) {
  const url = pageAddress(href);
  url.searchParams.set("lang", lang);
  return url.href;
}

export function reportAddress(href, lang, report) {
  return `${languageAddress(href, lang)}#r=${report}`;
}

// A person types this address, so it has no protocol and no last slash.
export function shortAddress(href) {
  const url = pageAddress(href);
  return (url.host + url.pathname).replace(/\/$/, "");
}
