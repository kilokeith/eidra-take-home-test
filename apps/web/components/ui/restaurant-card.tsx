"use client";

import { Badge } from "@/components/ui/badge";
import { imageLoader } from "@/lib/image-helpers";
import { queryClient } from "@/lib/providers";
import { useOpenStatus, usePriceRange } from "@/stores/queries";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";

import type { Restaurant } from "@repo/types/restaurant";

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  const { data: openStatusData } = useOpenStatus(restaurant.id);
  const { data: priceRangeData } = usePriceRange(restaurant.price_range_id);

  // update cached restaurant data with price range info
  useEffect(() => {
    if (!priceRangeData) return;

    const priceRange = priceRangeData.range;
    queryClient.setQueryData<{ restaurants: Restaurant[] } | undefined>(["restaurants"], (oldData) => {
      if (!oldData?.restaurants) return oldData;

      return {
        ...oldData,
        restaurants: oldData.restaurants.map((r) => (r.id === restaurant.id ? { ...r, price_range: priceRange } : r)),
      };
    });
  }, [priceRangeData, restaurant.id]);

  // determine if restaurant is open
  const isOpen = openStatusData?.is_open ?? true;

  // format delivery time
  const deliveryTime =
    restaurant.delivery_time_minutes >= 60
      ? `${Math.floor(restaurant.delivery_time_minutes / 60)} hour${restaurant.delivery_time_minutes >= 120 ? "s" : ""}`
      : `${restaurant.delivery_time_minutes} min`;

  return (
    <div
      className={`w-[327px] h-[202px] relative overflow-hidden bg-white border border-stroke rounded-lg p-6 gap-2 transition-all duration-300 ${!isOpen ? "opacity-60 cursor-not-allowed" : "cursor-pointer"}`}
    >
      <Image
        src={restaurant.image_url}
        loader={imageLoader}
        width={140}
        height={140}
        alt={restaurant.name}
        className='absolute -top-8 -right-8 z-0'
      />

      <div className='flex flex-col h-full justify-between z-10'>
        <div className='flex items-start justify-start gap-2 mb-4 z-10'>
          <Badge className='flex items-center gap-2'>
            <div
              className='w-2 h-2 rounded-full'
              style={{
                backgroundColor: isOpen ? "var(--color-green)" : "rgba(0, 0, 0, 0.3)",
              }}
            />
            <span className='text-body'>{isOpen ? "Open" : "Closed"}</span>
          </Badge>
          {isOpen && <Badge className='text-body'>{deliveryTime}</Badge>}
        </div>

        {!isOpen && (
          <p className='px-3 py-2 text-body border border-stroke w-fit self-center rounded-lg text-center bg-off-white'>
            Opens tomorrow at 12 pm
          </p>
        )}

        <div className='flex items-center justify-between z-10'>
          <h3 className='text-title'>{restaurant.name}</h3>
          <button
            className='rounded-full p-2 transition-all duration-200'
            style={{
              backgroundColor: isOpen ? "var(--color-green)" : "rgba(0, 0, 0, 0.1)",
              cursor: isOpen ? "pointer" : "not-allowed",
            }}
          >
            <ArrowRight className='h-4 w-4' style={{ color: isOpen ? "var(--color-white)" : "rgba(0, 0, 0, 0.3)" }} />
          </button>
        </div>
      </div>
    </div>
  );
}
