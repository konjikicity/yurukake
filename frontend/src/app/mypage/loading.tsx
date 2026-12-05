import { Skeleton } from "@/components/ui/skeleton";

export default function MyPageLoading() {
  return (
    <div className="mx-auto max-w-5xl p-4 md:p-8" aria-busy="true" aria-label="よみこみちゅう">
      <Skeleton className="mb-6 h-8 w-36" />
      <div className="grid gap-6 lg:grid-cols-[200px_minmax(0,1fr)]">
        <Skeleton className="h-11 w-full rounded-full lg:h-64 lg:rounded-xl" />
        <div className="space-y-6">
          <Skeleton className="h-28 w-full rounded-xl" />
          <Skeleton className="h-36 w-full rounded-xl" />
          <Skeleton className="h-64 w-full rounded-xl" />
        </div>
      </div>
    </div>
  );
}
