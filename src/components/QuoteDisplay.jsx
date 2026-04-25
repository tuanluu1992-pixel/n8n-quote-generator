const CLIENT_LABELS = { startup: 'Startup', smb: 'SMB', enterprise: 'Enterprise' }

function currency(amount) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount ?? 0)
}

export default function QuoteDisplay({ quote }) {
  if (!quote) return null

  const { quoteId, clientType, lineItems = [], subtotal, tax, total, notes } = quote

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Project Quote</h2>
          {quoteId && <p className="mt-0.5 text-sm text-slate-500">#{quoteId}</p>}
        </div>
        {clientType && (
          <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-200">
            {CLIENT_LABELS[clientType] ?? clientType}
          </span>
        )}
      </div>

      {/* Line items */}
      {lineItems.length > 0 && (
        <div className="overflow-hidden rounded-lg border border-slate-200">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="px-4 py-3">Description</th>
                <th className="px-4 py-3 text-right">Hrs</th>
                <th className="px-4 py-3 text-right">Rate</th>
                <th className="px-4 py-3 text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {lineItems.map((item, i) => (
                <tr key={i} className="text-slate-700">
                  <td className="px-4 py-3">{item.description}</td>
                  <td className="px-4 py-3 text-right tabular-nums">{item.hours}</td>
                  <td className="px-4 py-3 text-right tabular-nums">{currency(item.rate)}</td>
                  <td className="px-4 py-3 text-right tabular-nums font-medium">{currency(item.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Totals */}
      <div className="flex flex-col items-end gap-1.5 text-sm">
        {subtotal != null && (
          <div className="flex w-48 justify-between gap-4 text-slate-600">
            <span>Subtotal</span>
            <span className="tabular-nums">{currency(subtotal)}</span>
          </div>
        )}
        {tax != null && (
          <div className="flex w-48 justify-between gap-4 text-slate-600">
            <span>Tax</span>
            <span className="tabular-nums">{currency(tax)}</span>
          </div>
        )}
        {total != null && (
          <div className="mt-1 flex w-48 justify-between gap-4 border-t border-slate-200 pt-2 font-bold text-slate-900">
            <span>Total</span>
            <span className="tabular-nums">{currency(total)}</span>
          </div>
        )}
      </div>

      {/* Notes */}
      {notes && (
        <p className="rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-800 ring-1 ring-amber-200">
          {notes}
        </p>
      )}

      {/* Fallback: show raw JSON if no structured data */}
      {lineItems.length === 0 && total == null && (
        <pre className="overflow-x-auto rounded-lg bg-slate-50 p-4 text-xs text-slate-700 ring-1 ring-slate-200">
          {JSON.stringify(quote, null, 2)}
        </pre>
      )}
    </div>
  )
}
