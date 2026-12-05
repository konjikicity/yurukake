import { Skeleton } from "@/components/ui/skeleton";
import MonthCardSkeleton from "@/components/MonthCardSkeleton";

export default function DashboardLoading() {
  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 md:space-y-8 md:p-8" aria-busy="true" aria-label="よみこみちゅう">
      <div className="flex items-end justify-between">
        <Skeleton className="h-12 w-44" />
        <Skeleton className="h-11 w-28 rounded-full" />
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <Skeleton className="h-52 rounded-xl lg:col-span-2" />
        <Skeleton className="h-52 rounded-xl" />
      </div>
      <Skeleton className="h-20 w-full rounded-xl" />
      <Skeleton className="h-80 w-full rounded-xl" />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <MonthCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}
