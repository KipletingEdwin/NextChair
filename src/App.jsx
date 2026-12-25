import { ServiceList } from "./features/booking/ServiceList";

function App() {
  
  return (
    <main className="p-6 text-4xl text-brass">
      <h1 className="font-display" >NextChair</h1>
      <p className="mt-2 text-muted">Book your chair</p>
      <ServiceList/>
    </main>

  );
}

export default App;
