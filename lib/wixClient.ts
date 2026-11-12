import { createClient, OAuthStrategy, media } from "@wix/sdk";
import { posts, categories, tags } from "@wix/blog";

const clientId =
  process.env.WIX_CLIENT_ID || "eb0b0e56-b848-45a0-b70c-6c437fcb5446";

export function getWixClient() {
  return createClient({
    modules: {
      posts,
      categories,
      tags,
    },
    auth: OAuthStrategy({ clientId }),
  });
}

export function formatWixImageUrl(wixMediaUrl?: string | null): string {
  if (!wixMediaUrl) return "";
  if (wixMediaUrl.startsWith("http://") || wixMediaUrl.startsWith("https://")) {
    return wixMediaUrl;
  }
  try {
    const img = media.getImageUrl(wixMediaUrl);
    return img?.url || "";
  } catch {
    return "";
  }
}

// Helper to escape HTML characters
function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function richContentToHtml(richContent?: any): string {
  if (!richContent?.nodes || !Array.isArray(richContent.nodes)) {
    return "";
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function renderNodes(nodes: any[]): string {
    if (!nodes || !Array.isArray(nodes)) return "";
    return nodes.map((node) => renderNode(node)).join("");
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function renderNode(node: any): string {
    if (!node) return "";

    switch (node.type) {
      case "TEXT": {
        let text = escapeHtml(node.textData?.text || "");
        if (!text) return "";

        const decorations = node.textData?.decorations || [];
        for (const deco of decorations) {
          if (deco.type === "BOLD") {
            text = `<strong class="font-semibold text-foreground">${text}</strong>`;
          } else if (deco.type === "ITALIC") {
            text = `<em class="italic">${text}</em>`;
          } else if (deco.type === "UNDERLINE") {
            text = `<u class="underline underline-offset-4">${text}</u>`;
          } else if (deco.type === "LINK" && deco.linkData?.link?.url) {
            text = `<a href="${deco.linkData.link.url}" target="_blank" rel="noopener noreferrer" class="font-medium text-primary underline underline-offset-4 hover:opacity-80 transition-opacity">${text}</a>`;
          } else if (deco.type === "COLOR" && deco.colorData?.foreground) {
            const fg = deco.colorData.foreground;
            if (fg && fg !== "#000000" && fg !== "#000") {
              text = `<span style="color: ${fg}">${text}</span>`;
            }
          }
        }
        return text;
      }

      case "PARAGRAPH": {
        const inner = renderNodes(node.nodes || []);
        if (!inner.trim()) {
          return "";
        }
        return `<p class="text-base sm:text-lg text-foreground/90 leading-relaxed mb-6 last:mb-0">${inner}</p>`;
      }

      case "HEADING": {
        const level = Number(node.headingData?.level) || 2;
        const inner = renderNodes(node.nodes || []);
        if (!inner.trim()) return "";

        switch (level) {
          case 1:
            return `<h1 class="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mt-12 mb-6 scroll-m-20">${inner}</h1>`;
          case 2:
            return `<h2 class="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground mt-12 mb-6 pb-2 border-b border-border/60 scroll-m-20">${inner}</h2>`;
          case 3:
            return `<h3 class="text-xl sm:text-2xl font-semibold tracking-tight text-foreground mt-10 mb-5 scroll-m-20">${inner}</h3>`;
          case 4:
            return `<h4 class="text-lg sm:text-xl font-semibold tracking-tight text-foreground mt-8 mb-4 scroll-m-20">${inner}</h4>`;
          case 5:
            return `<h5 class="text-base sm:text-lg font-medium text-foreground mt-6 mb-3">${inner}</h5>`;
          case 6:
            return `<h6 class="text-sm sm:text-base font-medium text-muted-foreground mt-6 mb-3 uppercase tracking-wider">${inner}</h6>`;
          default:
            return `<h2 class="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground mt-12 mb-6 pb-2 border-b border-border/60 scroll-m-20">${inner}</h2>`;
        }
      }

      case "BULLETED_LIST": {
        const inner = renderNodes(node.nodes || []);
        return `<ul class="mb-8 ml-6 list-disc [&>li]:mt-2 text-foreground/90 text-base sm:text-lg leading-relaxed">${inner}</ul>`;
      }

      case "NUMBERED_LIST":
      case "ORDERED_LIST": {
        const inner = renderNodes(node.nodes || []);
        return `<ol class="mb-8 ml-6 list-decimal [&>li]:mt-2 text-foreground/90 text-base sm:text-lg leading-relaxed">${inner}</ol>`;
      }

      case "LIST_ITEM": {
        const inner = renderNodes(node.nodes || []);
        return `<li class="leading-relaxed mb-2 last:mb-0">${inner}</li>`;
      }

      case "BLOCKQUOTE": {
        const inner = renderNodes(node.nodes || []);
        return `<blockquote class="mb-8 border-l-4 border-primary pl-6 italic text-muted-foreground bg-muted/20 py-3 rounded-r-lg">${inner}</blockquote>`;
      }

      case "CODE_BLOCK": {
        const inner = renderNodes(node.nodes || []);
        return `<pre class="mb-8 overflow-x-auto rounded-xl bg-muted/80 p-5 border border-border font-mono text-sm leading-relaxed text-foreground"><code class="font-mono">${inner}</code></pre>`;
      }

      case "TABLE": {
        const rows = node.nodes || [];
        if (!rows.length) return "";

        const firstRow = rows[0];
        const bodyRows = rows.slice(1);

        const theadContent = (firstRow.nodes || [])
          .map((cell: any) => {
            const cellText = renderNodes(cell.nodes || []);
            return `<th class="h-12 px-5 text-left align-middle font-semibold text-foreground text-xs uppercase tracking-wider border-b border-border">${cellText}</th>`;
          })
          .join("");

        const tbodyContent = bodyRows
          .map((row: any) => {
            const cellsContent = (row.nodes || [])
              .map((cell: any) => {
                const cellText = renderNodes(cell.nodes || []);
                return `<td class="p-5 align-middle text-sm sm:text-base text-foreground/90 border-b border-border/60">${cellText}</td>`;
              })
              .join("");
            return `<tr class="border-b border-border/60 transition-colors hover:bg-muted/40">${cellsContent}</tr>`;
          })
          .join("");

        return `
          <div data-slot="table-container" class="relative w-full overflow-x-auto rounded-xl border border-border bg-card/60 shadow-xs mb-10">
            <table data-slot="table" class="w-full caption-bottom text-sm sm:text-base text-foreground border-collapse">
              <thead data-slot="table-header" class="border-b border-border bg-muted/60">
                <tr class="border-b border-border">${theadContent}</tr>
              </thead>
              <tbody data-slot="table-body" class="[&_tr:last-child]:border-0 divide-y divide-border/40">
                ${tbodyContent}
              </tbody>
            </table>
          </div>
        `;
      }

      case "TABLE_ROW": {
        const inner = renderNodes(node.nodes || []);
        return `<tr class="border-b border-border transition-colors hover:bg-muted/40">${inner}</tr>`;
      }

      case "TABLE_CELL": {
        const inner = renderNodes(node.nodes || []);
        return `<td class="p-5 align-middle text-sm sm:text-base text-foreground/90">${inner}</td>`;
      }

      case "IMAGE": {
        const src =
          node.imageData?.image?.src?.url ||
          formatWixImageUrl(node.imageData?.image?.src?.id);
        const alt = node.imageData?.altText || "";
        return src
          ? `<figure class="mb-10"><img src="${src}" alt="${alt}" class="rounded-xl border border-border/60 shadow-sm max-w-full h-auto mx-auto object-cover" />${
              alt ? `<figcaption class="text-center text-xs text-muted-foreground mt-2">${alt}</figcaption>` : ""
            }</figure>`
          : "";
      }

      case "DIVIDER": {
        return `<hr class="my-10 border-border" />`;
      }

      default: {
        if (node.nodes && node.nodes.length > 0) {
          return renderNodes(node.nodes);
        }
        return "";
      }
    }
  }

  return richContent.nodes
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    .map((node: any) => renderNode(node))
    .filter(Boolean)
    .join("\n");
}
