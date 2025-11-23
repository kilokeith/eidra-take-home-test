"use client";

import { RestaurantCard } from "@/components/ui/restaurant-card";
import { useAppStore } from "@/stores/appStore";
import { useRestaurants } from "@/stores/queries";
import { useMemo } from "react";

export function Restaurants() {
  const { data, isLoading, isError } = useRestaurants();
  const { getFilteredRestaurants } = useAppStore((state) => state.actions);
  const selectedFilterIds = useAppStore((state) => state.selectedFilterIds);
  const selectedTimeRanges = useAppStore((state) => state.selectedTimeRanges);
  const selectedPriceRanges = useAppStore((state) => state.selectedPriceRanges);
  const restaurantsData = data?.restaurants ?? [];
  // update restaurants when filters change
  const filteredRestaurants = useMemo(
    () => getFilteredRestaurants(restaurantsData),
    [restaurantsData, selectedFilterIds, selectedTimeRanges, selectedPriceRanges, getFilteredRestaurants],
  );

  if (isLoading) {
    return (
      <div className='py-6 h-full'>
        <h2 className='text-h1 text-black mb-6'>{"Restaurant's"}</h2>
        <div className='flex items-center justify-center h-64'>
          <span className='text-body text-black/50'>Loading restaurants...</span>
        </div>
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className='py-6 h-full'>
        <h2 className='text-h1 text-black mb-6'>{"Restaurant's"}</h2>
        <div className='flex items-center justify-center h-64'>
          <span className='text-body text-red-500'>Failed to load restaurants</span>
        </div>
      </div>
    );
  }

  return (
    <div className='py-6 h-full'>
      <h2 className='text-h1 text-black mb-6'>{"Restaurant's"}</h2>
      {filteredRestaurants?.length === 0 ? (
        <div className='flex items-center justify-center h-64'>
          <span className='text-body text-black/50'>No restaurants match your filters</span>
        </div>
      ) : (
        <div
          className='grid gap-6 justify-items-start'
          style={{ gridTemplateColumns: "repeat(auto-fill, minmax(327px, 1fr))" }}
        >
          {filteredRestaurants?.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      )}
    </div>
  );
}
