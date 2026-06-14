import React from "react";

export const ProductGridSkeleton = ({ count = 8 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4 gap-6 xl:gap-8">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="flex flex-col bg-[#0a0a0a] border border-white/[0.06] rounded-md overflow-hidden">
          {/* Card Image Shimmer — taller aspect */}
          <div className="w-full aspect-[2/3] bg-white/[0.03] relative overflow-hidden animate-pulse">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.05] to-transparent -translate-x-full animate-[shimmer_2s_infinite]"></div>
          </div>
          {/* Info area shimmer */}
          <div className="p-5 space-y-3">
            <div className="flex justify-between">
              <div className="h-3 w-1/3 bg-white/[0.06] rounded animate-pulse"></div>
              <div className="h-3 w-1/5 bg-white/[0.04] rounded animate-pulse"></div>
            </div>
            <div className="h-5 w-4/5 bg-white/[0.08] rounded animate-pulse"></div>
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, j) => (
                <div key={j} className="w-3.5 h-3.5 rounded-full bg-white/[0.05] animate-pulse"></div>
              ))}
            </div>
            <div className="h-6 w-1/3 bg-white/[0.08] rounded animate-pulse"></div>
            <div className="flex gap-2 pt-1">
              <div className="w-4 h-4 rounded-full bg-white/[0.06] animate-pulse"></div>
              <div className="w-4 h-4 rounded-full bg-white/[0.06] animate-pulse"></div>
              <div className="w-4 h-4 rounded-full bg-white/[0.06] animate-pulse"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export const ProductDetailSkeleton = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 animate-pulse">
      {/* Left Gallery Shimmer */}
      <div className="lg:col-span-7 flex flex-col md:flex-row-reverse gap-4">
        <div className="w-full aspect-[4/5] bg-white/[0.03] border border-white/[0.05] rounded-sm relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.05] to-transparent -translate-x-full animate-[shimmer_2s_infinite]"></div>
        </div>
        <div className="flex md:flex-col gap-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="w-20 aspect-square bg-white/[0.03] border border-white/[0.05] rounded-sm relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.05] to-transparent -translate-x-full animate-[shimmer_2s_infinite]"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Details Shimmer */}
      <div className="lg:col-span-5 flex flex-col space-y-6">
        <div className="h-4 w-1/4 bg-white/[0.05] rounded"></div>
        <div className="h-8 w-3/4 bg-white/[0.08] rounded"></div>
        <div className="h-4 w-1/3 bg-white/[0.05] rounded"></div>
        <div className="h-6 w-1/5 bg-white/[0.08] rounded"></div>
        <hr className="border-white/[0.08]" />
        <div className="space-y-2">
          <div className="h-3 w-full bg-white/[0.05] rounded"></div>
          <div className="h-3 w-full bg-white/[0.05] rounded"></div>
          <div className="h-3 w-4/5 bg-white/[0.05] rounded"></div>
        </div>
        <div className="space-y-4 pt-4">
          <div className="h-4 w-1/4 bg-white/[0.08] rounded"></div>
          <div className="flex gap-3">
            <div className="w-12 h-12 rounded-full bg-white/[0.05]"></div>
            <div className="w-12 h-12 rounded-full bg-white/[0.05]"></div>
          </div>
        </div>
        <div className="space-y-4 pt-2">
          <div className="h-4 w-1/4 bg-white/[0.08] rounded"></div>
          <div className="flex gap-3">
            <div className="w-14 h-8 bg-white/[0.05] rounded"></div>
            <div className="w-14 h-8 bg-white/[0.05] rounded"></div>
            <div className="w-14 h-8 bg-white/[0.05] rounded"></div>
          </div>
        </div>
        <div className="h-14 w-full bg-white/[0.08] rounded-sm pt-4"></div>
      </div>
    </div>
  );
};
