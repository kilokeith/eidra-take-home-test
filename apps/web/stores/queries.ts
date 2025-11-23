import {
  fetchFilter,
  fetchFilters,
  fetchOpenStatus,
  fetchPriceRange,
  fetchRestaurant,
  fetchRestaurants,
} from "@/lib/api";
import { useQuery } from "@tanstack/react-query";

const FIVE_MINUTES = 5 * 60 * 1000;

export function useRestaurants() {
  return useQuery({
    queryKey: ["restaurants"],
    queryFn: fetchRestaurants,
    staleTime: FIVE_MINUTES,
  });
}

export function useRestaurant(restaurantId: string) {
  return useQuery({
    queryKey: ["restaurant", restaurantId],
    queryFn: () => fetchRestaurant(restaurantId),
    staleTime: FIVE_MINUTES,
  });
}

export function useFilters() {
  return useQuery({
    queryKey: ["filters"],
    queryFn: fetchFilters,
    staleTime: FIVE_MINUTES,
  });
}

export function useFilter(filterId: string) {
  return useQuery({
    queryKey: ["filters", filterId],
    queryFn: () => fetchFilter(filterId),
    staleTime: FIVE_MINUTES,
  });
}

export function useOpenStatus(restaurantId: string) {
  return useQuery({
    queryKey: ["openStatus", restaurantId],
    queryFn: () => fetchOpenStatus(restaurantId),
    staleTime: FIVE_MINUTES,
    enabled: !!restaurantId,
  });
}

export function usePriceRange(priceRangeId: string) {
  return useQuery({
    queryKey: ["priceRange", priceRangeId],
    queryFn: () => fetchPriceRange(priceRangeId),
    staleTime: FIVE_MINUTES,
    enabled: !!priceRangeId,
  });
}
