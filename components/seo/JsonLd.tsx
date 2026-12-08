/** Renders a pre-serialised (and "<"-escaped) JSON-LD graph from lib/seo.ts. */
export function JsonLd({ data }: { data: string }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: data }} />;
}
