
import { times } from '../../data/times'

export default function TimePicker({ selectedTime, onSelect }) {
  return (
    <div className="mt-4 grid grid-cols-3 gap-2">
      {times.map((time) => (
        <button
          key={time}
          type="button"
          onClick={() => onSelect(time)}
          aria-pressed={time === selectedTime}
          className={`cursor-pointer rounded-2xl py-4 font-bold ${
            time === selectedTime ? 'bg-brass text-ink' : 'bg-surface'
          }`}
        >
          {time}
        </button>
      ))}
    </div>
  )
}