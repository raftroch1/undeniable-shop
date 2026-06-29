type ShopifyResponse<T> = { data: T; errors?: { message: string }[] };

const SHOPIFY_API_URL = process.env.SHOPIFY_STOREFRONT_API_URL;
const SHOPIFY_ACCESS_TOKEN = process.env.SHOPIFY_ACCESS_TOKEN;

export async function shopifyFetch<T>({
  query,
  variables,
  tags,
  revalidate = 3600,
}: {
  query: string;
  variables?: Record<string, unknown>;
  tags?: string[];
  revalidate?: number;
}): Promise<T> {
  if (!SHOPIFY_API_URL || !SHOPIFY_ACCESS_TOKEN) {
    throw new Error(
      "Missing Shopify environment variables: SHOPIFY_STOREFRONT_API_URL and SHOPIFY_ACCESS_TOKEN must be set",
    );
  }

  const res = await fetch(SHOPIFY_API_URL, {
    method: "POST",
    headers: {
      "X-Shopify-Storefront-Access-Token": SHOPIFY_ACCESS_TOKEN,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query, variables }),
    next: { tags, revalidate },
  });

  if (!res.ok) {
    throw new Error(`Shopify API error: ${res.status} ${res.statusText}`);
  }

  const json: ShopifyResponse<T> = await res.json();

  if (json.errors) {
    throw new Error(
      `Shopify GraphQL error: ${json.errors.map((e) => e.message).join(", ")}`,
    );
  }

  return json.data;
}
