type RegexRequest = { pattern: string; flags: string; text: string };
type RegexMatch = { match: string; index: number | undefined; groups: (string | undefined)[] };
type RegexResponse = { matches: RegexMatch[] } | { error: true };
const scope = self as unknown as {
  onmessage: ((event: MessageEvent<RegexRequest>) => void) | null;
  postMessage: (message: RegexResponse) => void;
};
scope.onmessage = (event) => {
  const { pattern, flags, text } = event.data;
  try {
    const safeFlags = flags.includes("g") ? flags : flags + "g";
    const expression = new RegExp(pattern, safeFlags);
    const matches: RegexMatch[] = [];
    for (const match of text.matchAll(expression)) {
      matches.push({ match: match[0], index: match.index, groups: match.slice(1) });
      if (matches.length >= 500) break;
    }
    scope.postMessage({ matches });
  } catch {
    scope.postMessage({ error: true });
  }
};
