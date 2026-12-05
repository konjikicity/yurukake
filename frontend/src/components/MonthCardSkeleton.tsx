import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function MonthCardSkeleton() {
  return (
    <Card size="sm">
      <CardContent className="space-y-2">
        <Skeleton className="h-5 w-10" />
        <Skeleton className="h-7 w-28" />
        <Skeleton className="h-1.5 w-full" />
        <Skeleton className="h-1.5 w-2/3" />
        <Skeleton className="h-8 w-full" />
      </CardContent>
    </Card>
  );
}
