
import { useState } from 'react'
//import ServiceList from '../features/booking/ServiceList'
//import { services } from '../data/services'
import { services } from '../data/service'
import { ServiceList } from '../features/booking/ServiceList'

export default function BookingPage() {
  const [selectedId, setSelectedId] = useState(null)
  const [step, setStep] = useState(1)
  const service = services.find((s) => s.id === selectedId)

  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="font-display text-4xl text-brass">NextChair</h1>

      {step === 1 ? (
        <ServiceList
          selectedId={selectedId}
          onSelect={setSelectedId}
          onContinue={() => setStep(2)}
        />
        
      ) : (
        <>
          <p className="mt-6">Selected: {service.name}</p>
          <button type="button" className="mt-4 underline" onClick={() => setStep(1)}>
            Back
          </button>
        </>
      )}
    </main>
  )
}