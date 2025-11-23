"use client";

import { Badge } from "@/components/ui/badge";
import { useAppStore } from "@/stores/appStore";
import { useFilters } from "@/stores/queries";

const deliveryTimes = [
  { label: "0-10 min", value: "0-10" },
  { label: "10-30 min", value: "10-30" },
  { label: "30-60 min", value: "30-60" },
  { label: "1 hour+", value: "60+" },
];

const priceRanges = [
  { label: "$", value: "$" },
  { label: "$$", value: "$$" },
  { label: "$$$", value: "$$$" },
  { label: "$$$$", value: "$$$$" },
];

export function Sidebar() {
  const { data: filtersData } = useFilters();
  const { toggleFilter, toggleTimeRange, togglePriceRange } = useAppStore((state) => state.actions);
  const selectedFilterIds = useAppStore((state) => state.selectedFilterIds);
  const selectedTimeRanges = useAppStore((state) => state.selectedTimeRanges);
  const selectedPriceRanges = useAppStore((state) => state.selectedPriceRanges);

  return (
    <aside className='w-64 bg-white border border-stroke rounded-lg p-6'>
      <h2 className='text-h1 text-black mb-6'>Filter</h2>

      <div className='mb-8'>
        <h3 className='text-subtitle text-black/50 mb-4'>Food Category</h3>
        <div className='flex flex-col gap-2 w-fit'>
          {filtersData?.filters?.map((filter) => {
            const isSelected = selectedFilterIds?.includes(filter.id);
            return (
              <Badge
                key={filter.id}
                onClick={() => toggleFilter(filter.id)}
                className={isSelected ? "bg-black text-white" : "bg-white text-black"}
              >
                {filter.name}
              </Badge>
            );
          })}
        </div>
      </div>

      <div className='mb-8'>
        <h3 className='text-subtitle text-black/50 mb-4'>Delivery Time</h3>
        <div className='flex flex-wrap gap-2'>
          {deliveryTimes.map((time) => (
            <Badge
              key={time.value}
              onClick={() => toggleTimeRange(time.value)}
              className={selectedTimeRanges.includes(time.value) ? "bg-black text-white" : "bg-white text-black"}
            >
              {time.label}
            </Badge>
          ))}
        </div>
      </div>

      <div>
        <h3 className='text-subtitle text-black/50 mb-4'>Price Range</h3>
        <div className='flex gap-2'>
          {priceRanges.map((price) => (
            <Badge
              key={price.value}
              onClick={() => togglePriceRange(price.value)}
              className={`px-3 py-2 rounded-lg text-body transition-all duration-200 border border-stroke ${
                selectedPriceRanges.includes(price.value) ? "bg-black text-white" : "bg-white text-black"
              }`}
            >
              {price.label}
            </Badge>
          ))}
        </div>
      </div>
    </aside>
  );
}
