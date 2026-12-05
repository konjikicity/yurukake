import { Skeleton } from "@/components/ui/skeleton";

export default function MonthDetailLoading() {
  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-8" aria-busy="true" aria-label="よみこみちゅう">
      <div className="flex items-end justify-between">
        <Skeleton className="h-20 w-64" />
        <Skeleton className="h-11 w-40 rounded-full" />
      </div>
      <Skeleton className="h-20 w-full rounded-xl" />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-6">
          <Skeleton className="h-48 rounded-xl" />
          <Skeleton className="h-80 rounded-xl" />
        </div>
        <Skeleton className="h-64 rounded-xl" />
      </div>
    </div>
  );
}
