import { Skeleton } from "@/components/ui/skeleton";

export default function MonthCardSkeleton() {
  return (
    <div className="flex min-h-14 items-center gap-6 px-4 py-3 md:px-6">
      <Skeleton className="h-5 w-10" />
      <Skeleton className="h-6 w-28" />
      <Skeleton className="hidden h-5 flex-1 md:block" />
    </div>
  );
}
