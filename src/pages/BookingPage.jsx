
import { useState } from 'react'
import { ServiceList } from '../features/booking/ServiceList'
import BarberPicker from '../features/booking/BarberPicker'
import TimePicker from '../features/booking/TimePicker'
import DetailsForm from '../features/booking/DetailsForm'
import { services } from '../data/service'
import { barbers } from '../data/barbers'
import DatePicker from '../features/booking/DatePicker'

export default function BookingPage() {
  const [step, setStep] = useState(1)
  const [selectedId, setSelectedId] = useState(null)
  const [barberId, setBarberId] = useState(null)
  const [selectedTime, setSelectedTime] = useState(null)
  const [customer, setCustomer] = useState(null)
  const [selectedDay, setSelectedDay] = useState(null);

  const service = services.find((s) => s.id === selectedId)
  const barber = barbers.find((b) => b.id === barberId)

  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="font-display text-4xl text-brass">NextChair</h1>

      {step === 1 && (
        <ServiceList
          selectedId={selectedId}
          onSelect={setSelectedId}
          onContinue={() => setStep(2)}
        />
      )}

      {step === 2 && (
        <>
          <p className="mt-6 text-muted">{service.name}: pick a barber and time</p>
          <BarberPicker selectedBarberId={barberId} onSelect={setBarberId} />
          <DatePicker selectedDay={selectedDay} onSelect={setSelectedDay}   />
          <TimePicker selectedTime={selectedTime} onSelect={setSelectedTime} />
          <button
            type="button"
            disabled={!barberId || !selectedDay || !selectedTime}
            onClick={() => setStep(3)}
            className="mt-6 w-full cursor-pointer rounded-full bg-brass py-4 font-bold text-ink disabled:cursor-not-allowed disabled:opacity-40"
          >
            Continue
          </button>
          <button type="button" className="mt-4 underline" onClick={() => setStep(1)}>
            Back
          </button>
        </>
      )}

      {step === 3 && !customer && (
        <>
          <p className="mt-6 text-muted">
            {service.name} with {barber.name} at {selectedTime}
          </p>
          <DetailsForm onConfirm={setCustomer} />
          <button type="button" className="mt-4 underline" onClick={() => setStep(2)}>
            Back
          </button>
        </>
      )}

      {customer && (
        <p className="mt-6">
          Thanks, {customer.name}. Your {service.name} with {barber.name} is  on {selectedDay} at {selectedTime}.
        </p>
      )}
    </main>
  )
}