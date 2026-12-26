import { RouterProvider } from "react-router";
import { ServiceList } from "./features/booking/ServiceList";
import BookingPage from "./pages/BookingPage";
import { router } from "./router";

function App() {
  
  return (
     <RouterProvider  router={router} />

  );
}

export default App;
