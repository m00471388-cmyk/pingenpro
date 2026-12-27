import { Skeleton } from "@/components/ui/skeleton";

export const PinSkeleton = () => {
  return (
    <div className="rounded-xl overflow-hidden border bg-card/80 backdrop-blur-sm shadow-sm">
      {/* Pin Preview Skeleton */}
      <div className="aspect-[2/3] relative overflow-hidden">
        <Skeleton className="w-full h-full" />
        
        {/* Fake content overlay */}
        <div className="absolute inset-0 flex flex-col justify-end p-4">
          <Skeleton className="h-4 w-3/4 mb-2" />
          <Skeleton className="h-3 w-1/2 mb-3" />
          <Skeleton className="h-2 w-1/3" />
        </div>
      </div>

      {/* Action Row Skeleton */}
      <div className="flex items-center justify-center gap-2 p-2 border-t bg-background/95">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-7 w-7 rounded-md" />
        ))}
      </div>
    </div>
  );
};

export const PinSkeletonGrid = ({ count = 6 }: { count?: number }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <PinSkeleton key={i} />
      ))}
    </div>
  );
};
