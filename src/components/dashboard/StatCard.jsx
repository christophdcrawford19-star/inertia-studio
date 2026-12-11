
export default function StatCard({
  title,
  value,
  description,
  icon: Icon,
  valueColor = 'text-white',
}) {
  return (
    <div className="rounded-xl border border-neutral-800 bg-[#161616] p-5 transition-colors hover:border-neutral-600">

      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-neutral-400">
          {title}
        </p>

        <div className="rounded-lg bg-neutral-800 p-2">
          <Icon
            size={18}
            strokeWidth={1.7}
            className="text-neutral-400"
          />
        </div>
      </div>

      <h2 className={`mt-4 text-2xl font-semibold tracking-tight ${valueColor}`}>
        {value}
      </h2>

      <p className="mt-2 text-xs text-neutral-500">
        {description}
      </p>

    </div>
  )
}
