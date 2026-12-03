import { comparisonRows, tiers } from "@/lib/site";
import { cn } from "@/lib/utils";

export function ComparisonTable() {
  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-white shadow-[0_2px_16px_-8px_rgba(14,31,61,0.18)]">
      <table className="w-full min-w-[880px] border-collapse text-left text-sm">
        <caption className="sr-only">
          Full comparison of Hive Essentials, Hive Business and Hive Premium managed IT tiers
        </caption>
        <thead>
          <tr className="bg-navy text-white">
            <th scope="col" className="w-[29%] px-5 py-5 text-xs font-bold uppercase tracking-wider">
              What&apos;s included
            </th>
            {tiers.map((tier) => (
              <th
                key={tier.key}
                scope="col"
                className={cn(
                  "px-5 py-5",
                  tier.key === "business" && "bg-navy-soft",
                )}
              >
                <span className="block text-base font-bold">{tier.name}</span>
                <span className="mt-1 block text-xs font-normal text-white/70">
                  {tier.users}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {comparisonRows.map((row, index) => (
            <tr
              key={row.label}
              className={cn(
                "border-t border-line",
                index % 2 === 1 && "bg-cloud/60",
              )}
            >
              <th scope="row" className="px-5 py-4 font-semibold text-navy">
                {row.label}
              </th>
              {tiers.map((tier) => (
                <td
                  key={tier.key}
                  className={cn(
                    "px-5 py-4 align-top text-navy/85",
                    tier.key === "business" && "bg-gold/5",
                  )}
                >
                  {row.values[tier.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
