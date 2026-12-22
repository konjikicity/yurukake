import { Skeleton } from "@/components/ui/skeleton";
import MonthCardSkeleton from "@/components/MonthCardSkeleton";

export default function DashboardLoading() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 p-4 md:space-y-14 md:p-8" aria-busy="true" aria-label="よみこみちゅう">
      <div className="flex items-center justify-between">
        <Skeleton className="h-7 w-36" />
        <Skeleton className="h-11 w-28 rounded-full" />
      </div>
      <Skeleton className="h-36 w-full max-w-md rounded-xl" />
      <Skeleton className="h-48 w-full rounded-xl md:h-80" />
      <Skeleton className="h-20 w-full max-w-xl rounded-xl" />
      <Skeleton className="h-80 w-full rounded-xl" />
      <div className="divide-y divide-border rounded-xl bg-card">
        {Array.from({ length: 8 }).map((_, i) => (
          <MonthCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}
