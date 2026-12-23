/**
 * Modular placeholder for future WordPress + WooCommerce Store API integration.
 *
 * NOTE: Not active during the initial static Astro migration.
 * Future product listings, detail pages, categories, images, pricing,
 * cart, and checkout endpoints should be wired here without coupling
 * API logic into presentation components.
 */

export interface WooImage {
  id: number;
  src: string;
  thumbnail: string;
  alt: string;
  name: string;
}

export interface WooPrice {
  price: string;
  regular_price: string;
  sale_price: string;
  currency_code: string;
  currency_symbol: string;
  currency_minor_unit: number;
}

export interface WooCategory {
  id: number;
  name: string;
  slug: string;
}

export interface WooProduct {
  id: number;
  name: string;
  slug: string;
  permalink: string;
  description: string;
  short_description: string;
  prices: WooPrice;
  images: WooImage[];
  categories: WooCategory[];
}

export interface WooStoreConfig {
  baseUrl: string;
  storeApiPath?: string;
}

const DEFAULT_STORE_API_PATH = '/wp-json/wc/store/v1';

export function buildStoreApiUrl(config: WooStoreConfig, endpoint: string): string {
  const base = config.baseUrl.replace(/\/+$/, '');
  const apiPath = (config.storeApiPath ?? DEFAULT_STORE_API_PATH).replace(/\/+$/, '');
  const normalizedEndpoint = endpoint.replace(/^\/+/, '');
  return `${base}${apiPath}/${normalizedEndpoint}`;
}

export async function fetchProducts(
  _config: WooStoreConfig,
  _params?: { category?: string; perPage?: number; page?: number }
): Promise<WooProduct[]> {
  throw new Error('WooCommerce integration is not enabled in this static migration.');
}

export async function fetchProductBySlug(
  _config: WooStoreConfig,
  _slug: string
): Promise<WooProduct | null> {
  throw new Error('WooCommerce integration is not enabled in this static migration.');
}
