
export default function Dashboard() {
  return (
    <div>
      <p className="mb-2 text-sm text-neutral-500">
        {new Date().toLocaleDateString('en-GB', {
          weekday: 'long',
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        })}
      </p>

      <h1 className="text-3xl font-semibold tracking-tight">
        Welcome back.
      </h1>

      <p className="mt-2 text-neutral-400">
        Here's what's happening with your business.
      </p>
    </div>
  )
}
