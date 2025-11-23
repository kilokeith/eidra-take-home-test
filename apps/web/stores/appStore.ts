import { useStore } from "zustand";
import { createStore } from "zustand/vanilla";

import type { Restaurant } from "@repo/types/restaurant";

// define the shape of the state
export type AppState = {
  selectedFilterIds: string[];
  selectedTimeRanges: string[];
  selectedPriceRanges: string[];
};

// actions that can modify the state
export type AppActions = {
  actions: {
    toggleFilter: (filterId: string) => void;
    toggleTimeRange: (timeRange: string) => void;
    togglePriceRange: (priceRange: string) => void;
    getFilteredRestaurants: (restaurants: Restaurant[]) => Restaurant[];
    reset: () => void;
  };
};

export type AppStore = AppState & AppActions;

// default initial state
export const defaultInitState = (): AppState => ({
  selectedFilterIds: [],
  selectedTimeRanges: [],
  selectedPriceRanges: [],
});

// create zustand vanilla store
export const createAppStore = (initState: AppState = defaultInitState()) => {
  return createStore<AppStore>()((set, get) => ({
    ...initState,
    actions: {
      toggleFilter: (filterId) =>
        set((state) => ({
          selectedFilterIds: state.selectedFilterIds.includes(filterId)
            ? state.selectedFilterIds.filter((id) => id !== filterId)
            : [...state.selectedFilterIds, filterId],
        })),
      toggleTimeRange: (timeRange) =>
        set((state) => ({
          selectedTimeRanges: state.selectedTimeRanges.includes(timeRange)
            ? state.selectedTimeRanges.filter((t) => t !== timeRange)
            : [...state.selectedTimeRanges, timeRange],
        })),
      togglePriceRange: (priceRange) =>
        set((state) => ({
          selectedPriceRanges: state.selectedPriceRanges.includes(priceRange)
            ? state.selectedPriceRanges.filter((p) => p !== priceRange)
            : [...state.selectedPriceRanges, priceRange],
        })),
      getFilteredRestaurants: (restaurants) => {
        // get all price ranges from the query client cache
        // const priceRanges = queryClient.getQueriesData<Group[]>(["priceRange"]);
        // console.log("Cached price ranges:", priceRanges);

        const state = get();
        return restaurants.filter((restaurant) => {
          // Filter by category
          if (state.selectedFilterIds.length > 0) {
            const hasMatchingFilter = state.selectedFilterIds.some((filterId) =>
              restaurant.filter_ids.includes(filterId),
            );
            if (!hasMatchingFilter) return false;
          }

          // Filter by delivery time
          if (state.selectedTimeRanges.length > 0) {
            const matchesTime = state.selectedTimeRanges.some((range) => {
              const minutes = restaurant.delivery_time_minutes;
              switch (range) {
                case "0-10":
                  return minutes >= 0 && minutes <= 10;
                case "10-30":
                  return minutes > 10 && minutes <= 30;
                case "30-60":
                  return minutes > 30 && minutes <= 60;
                case "60+":
                  return minutes > 60;
                default:
                  return true;
              }
            });
            if (!matchesTime) return false;
          }

          // Filter by price range
          if (state.selectedPriceRanges.length > 0) {
            console.log("Filtering by price ranges:", state.selectedPriceRanges, restaurant.price_range);
            const matchesPrice = state.selectedPriceRanges.includes(restaurant.price_range);
            if (!matchesPrice) return false;
          }

          return true;
        });
      },
      reset: () => set(defaultInitState()),
    },
  }));
};

// create zustand store instance
export const appStore = createAppStore();

// Create the hook with proper typing that preserves reactivity
export const useAppStore = <T>(selector?: (state: AppStore) => T): T extends undefined ? AppStore : T => {
  return useStore(appStore, selector as any) as any;
};
