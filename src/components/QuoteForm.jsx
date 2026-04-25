export default function QuoteForm({ onSubmit, loading }) {
  function handleSubmit(e) {
    e.preventDefault()
    const data = new FormData(e.target)
    onSubmit({
      description: data.get('description'),
      estimatedHours: Number(data.get('estimatedHours')),
      clientType: data.get('clientType'),
    })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="description" className="text-sm font-medium text-slate-700">
          Project Description
        </label>
        <textarea
          id="description"
          name="description"
          required
          rows={4}
          placeholder="Describe the project scope, deliverables, and any key requirements…"
          className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="estimatedHours" className="text-sm font-medium text-slate-700">
          Estimated Hours
        </label>
        <input
          id="estimatedHours"
          name="estimatedHours"
          type="number"
          required
          min={1}
          placeholder="e.g. 40"
          className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="clientType" className="text-sm font-medium text-slate-700">
          Client Type
        </label>
        <select
          id="clientType"
          name="clientType"
          required
          defaultValue=""
          className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 appearance-none cursor-pointer"
        >
          <option value="" disabled>Select a client type…</option>
          <option value="startup">Startup</option>
          <option value="smb">SMB</option>
          <option value="enterprise">Enterprise</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-1 w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
            </svg>
            Generating…
          </span>
        ) : (
          'Generate Quote'
        )}
      </button>
    </form>
  )
}
