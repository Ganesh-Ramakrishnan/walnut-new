export function cdnUrl(src?: string): string {
  if (!src) return "";
  if (src.startsWith("http://") || src.startsWith("https://")) {
    return src;
  }
  const cdnBase = process.env.NEXT_PUBLIC_CDN_URL || "";
  const cleanBase = cdnBase.endsWith("/") ? cdnBase.slice(0, -1) : cdnBase;
  const cleanSrc = src.startsWith("/") ? src : `/${src}`;
  return cleanBase ? `${cleanBase}${cleanSrc}` : cleanSrc;
}

