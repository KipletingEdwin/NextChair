
export default function DetailsForm({ onConfirm }) {

    
  function handleSubmit(event) {
    event.preventDefault()
    const data = new FormData(event.target)
    onConfirm({ name: data.get('name'), phone: data.get('phone') })
  }

  const inputClass = 'mt-1 w-full rounded-2xl border border-line bg-surface p-4'

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      <label className="block">
        Name
        <input name="name" autoComplete="name" required className={inputClass} />
      </label>
      <label className="block">
        Mobile number
        <input name="phone" type="tel" autoComplete="tel" required className={inputClass} />
      </label>
      <button type="submit" className="w-full cursor-pointer rounded-full bg-brass py-4 font-bold text-ink">
        Confirm booking
      </button>
    </form>
  )
}