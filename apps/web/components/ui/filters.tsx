"use client";

import { imageLoader } from "@/lib/image-helpers";
import { useAppStore } from "@/stores/appStore";
import { useFilters } from "@/stores/queries";
import Image from "next/image";

import { ScrollArea, ScrollBar } from "@repo/ui/components/ui/scroll-area";

export function CategoryFilters() {
  const { data, isLoading, isError } = useFilters();
  const { toggleFilter } = useAppStore((state) => state.actions);
  const selectedFilterIds = useAppStore((state) => state.selectedFilterIds);

  if (isLoading) {
    return (
      <div className='pb-4 bg-off-white'>
        <div className='flex gap-3 py-3'>
          <span className='text-body text-black/50'>Loading categories...</span>
        </div>
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className='pb-4 bg-off-white'>
        <div className='flex gap-3 py-3'>
          <span className='text-body text-red-500'>Failed to load categories</span>
        </div>
      </div>
    );
  }

  return (
    <div className='pb-4 bg-off-white'>
      <ScrollArea className='w-full whitespace-nowrap'>
        <div className='flex gap-3'>
          {data?.filters?.map((filter) => {
            const isSelected = selectedFilterIds?.includes(filter.id);
            return (
              <button
                key={filter.id}
                onClick={() => toggleFilter(filter.id)}
                className={`flex items-center gap-2 px-4 rounded-lg min-w-fit cursor-pointer transition-all duration-200 border border-stroke ${
                  isSelected ? "bg-black text-white" : "bg-white text-black"
                }`}
              >
                <Image
                  src={filter.image_url}
                  loader={imageLoader}
                  width={80}
                  height={80}
                  alt={filter.name}
                  className=''
                />
                <span className={`text-title ${isSelected ? "text-white" : "text-black"}`}>{filter.name}</span>
              </button>
            );
          })}
        </div>
        <ScrollBar orientation='horizontal' />
      </ScrollArea>
    </div>
  );
}
