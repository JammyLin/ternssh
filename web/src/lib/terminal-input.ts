function stripBracketedPaste(input: string): string {
  if (input.startsWith("\x1b[200~")) {
    return input.slice("\x1b[200~".length).replace(/\x1b\[201~[\s\S]*$/, "");
  }
  if (input.includes("\x1b[201~")) {
    return input.replace(/\x1b\[201~[\s\S]*$/, "");
  }
  return input;
}

export function applyInputToDraft(draft: string, input: string): string {
  const text = stripBracketedPaste(input);
  if (text.includes("\r") || text === "\n") return "";
  if (text === "\x7f" || text === "\x08") return draft.slice(0, -1);
  if (text === "\x15" || text === "\x03") return "";
  if (text.startsWith("\x1b") || text === "\t") return draft;
  if (/[\x00-\x1f\x7f]/.test(text)) return draft;
  return draft + text;
}
