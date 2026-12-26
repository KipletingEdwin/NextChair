

import { useState } from "react";
import { services } from "../data/service";
import { ServiceList } from "../features/booking/ServiceList";
import TimePicker from "../features/booking/TimePicker";
import DetailsForm from "../features/booking/DetailsForm";

export default function BookingPage() {
  const [selectedId, setSelectedId] = useState(null);
  const [step, setStep] = useState(1);
  const service = services.find((s) => s.id === selectedId);
  const [selectedTime, setSelectedTime] = useState(null);
  const [customer, setCustomer] = useState(null);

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
          <p className="mt-6 text-muted">{service.name}: pick a time</p>
          <TimePicker selectedTime={selectedTime} onSelect={setSelectedTime} />
          <button
            type="button"
            disabled={!selectedTime}
            onClick={() => setStep(3)}
            className="mt-6 w-full cursor-pointer rounded-full bg-brass py-4 font-bold text-ink disabled:opacity-40"
          >
            Continue
          </button>
          <button
            type="button"
            className="mt-4 underline"
            onClick={() => setStep(1)}
          >
            Back
          </button>
        </>
      )}

      {step === 3 && !customer && (
        <>
          <p className="mt-6 text-muted">
            {service.name} at {selectedTime}
          </p>
          <DetailsForm onConfirm={setCustomer} />
          <button
            type="button"
            className="mt-4 underline"
            onClick={() => setStep(2)}
          >
            Back
          </button>
        </>
      )}

      {customer && (
        <p className="mt-6">
          Thanks, {customer.name}. Your {service.name} is at {selectedTime}.
        </p>
      )}
    </main>
  );
}
