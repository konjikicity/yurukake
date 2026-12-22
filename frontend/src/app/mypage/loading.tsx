import { Skeleton } from "@/components/ui/skeleton";

export default function MyPageLoading() {
  return (
    <div className="mx-auto max-w-6xl p-4 md:p-8" aria-busy="true" aria-label="よみこみちゅう">
      <Skeleton className="mb-6 h-10 w-48" />
      <div className="grid gap-6 lg:grid-cols-[200px_minmax(0,1fr)]">
        <Skeleton className="h-11 w-full rounded-full lg:h-64 lg:rounded-xl" />
        <Skeleton className="h-[40rem] w-full rounded-xl" />
      </div>
    </div>
  );
}
