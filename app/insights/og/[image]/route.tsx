import { categories } from "~/lib/categories";
import { articles } from "~/lib/insights";
import { INSIGHTS_TITLE } from "~/lib/insights-pages";
import { plainImage, previewImage } from "~/lib/insights-og";

const CARD_IMAGE = "card.png";

// Written once at build time (static export): /insights/og/<key>.png for the list, each category and each article,
// and card.png, the plain picture for an article card with none of its own.
export const dynamic = "force-static";
export const dynamicParams = false;

function previews() {
  return new Map<string, { eyebrow: string; title: string }>([
    ["insights.png", { eyebrow: INSIGHTS_TITLE, title: "Plain advice on IT service management, written to be used" }],
    ...categories().map((c) => [`category-${c.slug}.png`, { eyebrow: INSIGHTS_TITLE, title: c.name }] as const),
    ...articles().map((a) => [`${a.slug}.png`, { eyebrow: a.category.name, title: a.title }] as const),
  ]);
}

export const generateStaticParams = () => [...previews().keys(), CARD_IMAGE].map((image) => ({ image }));

export async function GET(_request: Request, { params }: { params: Promise<{ image: string }> }) {
  const { image } = await params;
  if (image === CARD_IMAGE) return plainImage();
  const preview = previews().get(image);
  if (!preview) return new Response("Not found", { status: 404 });
  return previewImage(preview);
}
