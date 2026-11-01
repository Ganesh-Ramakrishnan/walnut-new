export function sanitizeBlogContent(html: string): string {
  if (!html) return "";
  // Strip malicious script and iframe injections if passed raw
  return html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, "")
    .trim();
}

export function sanitizeText(text: string): string {
  if (!text) return "";
  return text.trim();
}

