
import { useState } from 'react'
//import { services } from '../../data/services'
import { formatPrice } from '../../lib/formatPrice'
import { services } from '../../data/service'

export const ServiceList = () => {
  const [selectedId, setSelectedId] = useState(null)

  return (
    <>
      <ul className="mt-6 space-y-3">
        {services.map((service) => {
          const isSelected = service.id === selectedId

          return (
            <li key={service.id}>
              <button
                type="button"
                onClick={() => setSelectedId(service.id)}
                aria-pressed={isSelected}
                className={`flex w-full cursor-pointer items-center justify-between rounded-2xl border bg-surface p-4 text-left ${
                  isSelected ? 'border-brass' : 'border-line'
                }`}
              >
                <span>
                  <span className="block font-bold">{service.name}</span>
                  <span className="block text-muted">{service.durationMinutes} min</span>
                </span>
                <span className="font-display text-xl text-brass">
                  {formatPrice(service.pricePence)}
                </span>
              </button>
            </li>
          )
        })}
      </ul>

      <button
        type="button"
        disabled={selectedId === null}
        className="mt-6 w-full cursor-pointer rounded-full bg-brass py-4 font-bold text-ink disabled:cursor-not-allowed disabled:opacity-40"
      >
        Continue
      </button>
    </>
  )
}
