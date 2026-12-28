// The marks. "none" is not stored: a check without a mark is not done.
const LETTERS = { pass: "p", fail: "f", skip: "s", unsupported: "u" };
const MARKS = Object.fromEntries(Object.entries(LETTERS).map(([mark, letter]) => [letter, mark]));

// The order of the groups in the report.
export const GROUPS = ["fail", "pass", "skip", "unsupported", "none"];

// Write the results as short text for the address of the report.
export function encodeReport({ platform, time, marks }) {
  const list = Object.entries(marks).map(([id, mark]) => `${id}-${LETTERS[mark]}`);
  return ["1", platform ?? "other", Math.floor(time / 60000).toString(36), list.join("_")].join(".");
}

// Read the text again. The address can come from any person, so accept only
// known identifiers. Return null when the text is not a report.
export function decodeReport(text, knownIds, platforms) {
  const match = /^1\.([a-z]+)\.([0-9a-z]{1,7})\.([a-z0-9_-]*)$/.exec(text ?? "");
  if (!match) return null;
  const marks = {};
  for (const item of match[3].split("_")) {
    const [id, letter] = item.split("-");
    if (knownIds.includes(id) && Object.hasOwn(MARKS, letter)) marks[id] = MARKS[letter];
  }
  if (Object.keys(marks).length === 0) return null;
  return {
    platform: platforms.includes(match[1]) ? match[1] : "other",
    time: parseInt(match[2], 36) * 60000,
    marks,
  };
}

// Put the checks into groups. `checks` is a list of { id, kind }.
export function groupChecks(marks, checks) {
  return GROUPS.map((group) => ({
    group,
    checks: checks.filter(({ id }) => (marks[id] ?? "none") === group),
  })).filter(({ checks: found }) => found.length > 0);
}

export function reportText(data, checks, t, lang) {
  const lines = [
    t("report.title"),
    `${t("report.device")}: ${t(`platforms.${data.platform ?? "other"}`)}`,
    `${t("report.time")}: ${new Date(data.time).toLocaleString(lang)}`,
  ];
  for (const { group, checks: found } of groupChecks(data.marks, checks)) {
    lines.push("", `${t(`report.groups.${group}`)}:`);
    for (const { id, kind } of found) {
      const reason = group === "unsupported" ? ` (${t(`${kind}.${id}.unsupported`)})` : "";
      lines.push(`- ${t(`${kind}.${id}.title`)}${reason}`);
    }
  }
  lines.push("", t("report.limit"));
  return lines.join("\n") + "\n";
}
