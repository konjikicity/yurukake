import YearLine from "@/components/YearLine";
import { SAMPLE_MONTHS, SAMPLE_TODAY, SAMPLE_YEAR } from "@/lib/year-line-sample";

export default function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto grid max-w-6xl items-center gap-16 p-4 py-8 md:p-8 md:py-16 lg:grid-cols-2">
      <div className="hidden lg:block">
        <p className="text-5xl leading-tight font-bold">
          家計管理を、
          <br />
          シンプルに、
          <br />
          ゆるく。
        </p>
        <YearLine
          year={SAMPLE_YEAR}
          data={SAMPLE_MONTHS}
          today={SAMPLE_TODAY}
          sample
          compact
          className="mt-12"
        />
      </div>
      <div className="w-full">{children}</div>
    </div>
  );
}
