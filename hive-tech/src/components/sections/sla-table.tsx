import { slaRows } from "@/lib/site";

export function SlaTable() {
  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-white shadow-[0_2px_16px_-8px_rgba(14,31,61,0.18)]">
      <table className="w-full min-w-[720px] border-collapse text-left text-sm">
        <caption className="sr-only">
          Service level response targets by incident priority
        </caption>
        <thead>
          <tr className="bg-navy text-white">
            <th scope="col" className="px-5 py-4 text-xs font-bold uppercase tracking-wider">Priority</th>
            <th scope="col" className="px-5 py-4 text-xs font-bold uppercase tracking-wider">Example</th>
            <th scope="col" className="px-5 py-4 text-xs font-bold uppercase tracking-wider">Target response</th>
            <th scope="col" className="px-5 py-4 text-xs font-bold uppercase tracking-wider">Escalation</th>
          </tr>
        </thead>
        <tbody>
          {slaRows.map((row, index) => (
            <tr
              key={row.code}
              className={`border-t border-line ${index % 2 === 1 ? "bg-cloud/60" : ""}`}
            >
              <th scope="row" className="whitespace-nowrap px-5 py-4 font-bold text-navy">
                <span className="mr-2 rounded-md bg-gold/20 px-2 py-1 text-xs text-gold-deep">
                  {row.code}
                </span>
                {row.name}
              </th>
              <td className="px-5 py-4 text-navy/80">{row.example}</td>
              <td className="whitespace-nowrap px-5 py-4 font-semibold text-navy">{row.response}</td>
              <td className="px-5 py-4 text-navy/80">{row.escalation}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
