import { API_BASE_URL } from "@/data/constants";

import type { Filter, Filters, OpenStatus, PriceRange, Restaurant, RestaurantsResponse } from "@repo/types";

export async function fetchRestaurants(): Promise<RestaurantsResponse> {
  const response = await fetch(`${API_BASE_URL}/restaurants`);
  if (!response.ok) {
    throw new Error("Failed to fetch restaurants");
  }
  return response.json();
}

export async function fetchRestaurant(restaurantId: string): Promise<Restaurant> {
  const response = await fetch(`${API_BASE_URL}/restaurants/${restaurantId}`);
  if (!response.ok) {
    throw new Error("Failed to fetch restaurant");
  }
  return response.json();
}

export async function fetchFilters(): Promise<Filters> {
  const response = await fetch(`${API_BASE_URL}/filter`);
  if (!response.ok) {
    throw new Error("Failed to fetch filters");
  }
  return response.json();
}

export async function fetchFilter(filterId: string): Promise<Filter> {
  const response = await fetch(`${API_BASE_URL}/filter/${filterId}`);
  if (!response.ok) {
    throw new Error("Failed to fetch filter");
  }
  return response.json();
}

export async function fetchOpenStatus(restaurantId: string): Promise<OpenStatus> {
  const response = await fetch(`${API_BASE_URL}/open/${restaurantId}`);
  if (!response.ok) {
    throw new Error("Failed to fetch open status");
  }
  return response.json();
}

export async function fetchPriceRange(priceRangeId: string): Promise<PriceRange> {
  const response = await fetch(`${API_BASE_URL}/price-range/${priceRangeId}`);
  if (!response.ok) {
    throw new Error("Failed to fetch price range");
  }
  return response.json();
}
