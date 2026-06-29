import { shopifyFetch } from "./client";
import {
  GET_PRODUCT_BY_HANDLE,
  GET_PRODUCTS,
  GET_ALL_PRODUCT_HANDLES,
  GET_COLLECTION_BY_HANDLE,
} from "./queries";
import type {
  ShopifyProduct,
  ShopifyCollection,
} from "@/types/shopify";

export async function getProduct(
  handle: string,
): Promise<ShopifyProduct | null> {
  const { productByHandle } = await shopifyFetch<{
    productByHandle: ShopifyProduct | null;
  }>({
    query: GET_PRODUCT_BY_HANDLE,
    variables: { handle },
    tags: [`product:${handle}`],
    revalidate: 3600,
  });
  return productByHandle;
}

export async function getProducts(
  first: number = 24,
): Promise<ShopifyProduct[]> {
  const { products } = await shopifyFetch<{
    products: { nodes: ShopifyProduct[] };
  }>({
    query: GET_PRODUCTS,
    variables: { first },
    tags: ["products"],
    revalidate: 3600,
  });
  return products.nodes;
}

export async function getAllProductHandles(): Promise<{ handle: string }[]> {
  const { products } = await shopifyFetch<{
    products: { nodes: { handle: string }[] };
  }>({
    query: GET_ALL_PRODUCT_HANDLES,
    variables: { first: 250 },
    tags: ["products"],
    revalidate: 3600,
  });
  return products.nodes;
}

export async function getCollection(
  handle: string,
  first: number = 50,
): Promise<ShopifyCollection | null> {
  const { collectionByHandle } = await shopifyFetch<{
    collectionByHandle: ShopifyCollection | null;
  }>({
    query: GET_COLLECTION_BY_HANDLE,
    variables: { handle, first },
    tags: [`collection:${handle}`],
    revalidate: 3600,
  });
  return collectionByHandle;
}
